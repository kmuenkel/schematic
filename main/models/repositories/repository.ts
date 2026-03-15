import { PrismaClient, Prisma } from '@prisma/client';
import { isUuid } from '../../../src/main/utils/uuid';
import { pascalCase, replaceLast } from '../../../src/main/utils/string-helpers';

type Function = (...args: any[]) => any;
type MethodOf<T> = { [K in keyof T]: T[K] extends Function ? K : never }[keyof T];

type ClientNames = Prisma.TypeMap['meta']['modelProps'];
type Clients = PrismaClient[ClientNames];
type ClientActions = MethodOf<Clients>;

type Action<T extends ClientNames, A extends ClientActions> = Client<T>[A];
type ActionReturn<T extends ClientNames, A extends ClientActions> = ReturnType<Action<T, A>>;
type MethodStub<T extends ClientNames, A extends ClientActions> = (args: Args<T, A>) => ActionReturn<T, A>;
type ActionStub<T extends ClientNames, A extends ClientActions> = { [K in A]: MethodStub<T, A> };

type Savable = MethodOf<Pick<Clients, Extract<ClientActions, 'update' | 'create'>>>;
type Client<T extends ClientNames> = Pick<typeof PrismaClient.prototype, T>[T];
type Delegate<T extends ClientNames, A extends ClientActions> = Client<T>[A];
type Args<T extends ClientNames, A extends ClientActions = ClientActions> = NonNullable<Parameters<Delegate<T, A>>['0']>;
type Payload<T extends ClientNames, A extends Savable = Savable> = Args<T, A>['data'];
type PayloadValues<T extends ClientNames> = Payload<T>[keyof Payload<T>];

type Queryable = MethodOf<Pick<Clients, Extract<ClientActions, 'findFirst' | 'findMany' | 'update' | 'delete'>>>;
type EagerLoads<T extends ClientNames, A extends Queryable = Queryable> = Args<T, A>['include'];
type Conditions<T extends ClientNames, A extends Queryable = Queryable> = Args<T, A>['where'];

export class Repository<T extends ClientNames> {
  protected constructor(
    protected prisma: PrismaClient = new PrismaClient(),
    private clientName?: ClientNames,
  ) {}

  public save<A extends Savable = Savable>(payload: Payload<T, A>) {
    const id = this.getKeyValue(payload);

    return id && this.retrieve(id)
      ? this.update(id, payload as Payload<T, 'update'>)
      : this.create(payload as Payload<T, 'create'>);
  }

  public delete<A extends 'delete'>(conditions: PayloadValues<T>): ActionReturn<T, A>;
  public delete<A extends 'delete'>(conditions: Conditions<T, 'delete'>): ActionReturn<T, A>;
  public delete(conditions: PayloadValues<T> | Conditions<T, 'delete'>) {
    const client = this.getClient() as unknown as ActionStub<T, 'delete'>;
    const isId = typeof conditions === 'string' || typeof conditions === 'number';
    const query = isId ? this.queryById(conditions) : { where: conditions };

    return client.delete(query as Args<T, 'delete'>);
  }

  public retrieve<A extends 'findFirst'>(conditions: PayloadValues<T>, eager?: EagerLoads<T, A>): ActionReturn<T, A> | undefined;
  public retrieve<A extends 'findMany'>(conditions: Conditions<T, A>, eager?: EagerLoads<T, A>): ActionReturn<T, A>;
  public retrieve<A extends 'findFirst' | 'findMany'>(conditions: PayloadValues<T> | Conditions<T, 'findMany'>, eager?: EagerLoads<T, A>) {
    const client = this.getClient() as unknown as A extends 'findFirst'
      ? ActionStub<T, 'findFirst'> : ActionStub<T, 'findMany'>;
    const isId = typeof conditions === 'string' || typeof conditions === 'number';
    const query = (isId ? this.queryById(conditions) : { where: conditions }) as Args<T, A>;

    if (eager) {
      query.include = eager;
    }

    const result = isId
      ? (client as ActionStub<T, 'findFirst'>).findFirst(query)
      : (client as ActionStub<T, 'findMany'>).findMany(query);

    return result ? (result as ActionReturn<T, A>) : undefined;
  }

  public create<A extends 'create'>(payload: Payload<T, A>) {
    const client = this.getClient() as unknown as ActionStub<T, 'create'>;
    const query = { data: payload } as Args<T, A>;

    return client.create(query);
  }

  public update<A extends 'update'>(conditions: PayloadValues<T>, payload: Payload<T, A>): ActionReturn<T, A>;
  public update<A extends 'update'>(conditions: Conditions<T, A>, payload: Payload<T, A>): ActionReturn<T, A>;
  public update<A extends 'update'>(conditions: PayloadValues<T> | Conditions<T, A>, payload: Payload<T, A>) {
    const client = this.getClient() as unknown as ActionStub<T, 'update'>;
    const isId = typeof conditions === 'string' || typeof conditions === 'number';
    const query = { where: isId ? this.queryById(conditions).where : conditions, data: payload } as Args<T, A>;

    return client.update(query);
  }

  protected getClientName() {
    const currentRepositoryName = this.constructor.name;
    const modelName = replaceLast(currentRepositoryName, 'Repository', '');

    return this.clientName ?? (modelName.toLowerCase() as T);
  }

  protected getClient() {
    const clientName = this.getClientName();

    return this.prisma[clientName] as Client<T>;
  }

  protected queryById(id: PayloadValues<T>) {
    const keyNames = this.getKeyNames();
    const conditions = { OR: [] as any[] } satisfies Conditions<T>;
    const query = { where: conditions } satisfies Args<T, Queryable>;

    return keyNames.reduce((query, keyName) => {
      if (id) {
        query.where.OR.push({ [keyName]: this.transformKeyValue(id) });
      }

      return query;
    }, query) satisfies Args<T, Queryable>;
  }

  protected transformKeyValue(id: PayloadValues<T>): string | bigint {
    const isString = (num: any): num is string => typeof num === 'string';
    const isNumber = (num: any): num is number => typeof num === 'number';
    const isNumericString = (num: any): num is string => isString(num) && !isNaN(Number(num));
    const isNumeric = (num: any): num is string | number => isNumber(num) || isNumericString(num);

    switch (true) {
      case isString(id) && isUuid(id):
        return String(id);
      case isNumeric(id):
        return BigInt(id);
      default:
        throw new Error('Invalid id type: ' + typeof id);
    }
  }

  protected getKeyNames() {
    const modelName = pascalCase(this.getClientName());
    const models = Prisma.dmmf.datamodel.models;
    const model = models.find((model) => model.name === modelName);
    const uniqueFields = model?.fields.filter((field) => field.isId || field.isUnique);

    return (uniqueFields?.map((field) => field.name) ?? []) as (keyof Payload<T>)[];
  }

  protected getKeyValue(payload: Payload<T>): PayloadValues<T> {
    return this.getKeyNames().reduce((previousIdValue: any, currentIdField) => {
      return previousIdValue ?? payload[currentIdField];
    }, null);
  }
}
