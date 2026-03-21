export default interface Transformer<O = any, I = any> {
  transform(data: I): O;
}
