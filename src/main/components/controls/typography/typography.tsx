import React, { HTMLAttributes, FC } from 'react';
import { Typography } from './typography-styles';

type Props = { gutter?: boolean } & HTMLAttributes<HTMLParagraphElement>;

export const defaultProps = { gutter: true };
export const Header: FC<Props> = ({ gutter = defaultProps.gutter, ...props }: Props) => <Typography variant="header" as="h1" gutter={gutter} {...props} />;
export const Body: FC<Props> = ({ gutter = false, ...props }: Props) => <Typography variant="body" as="span" gutter={gutter} {...props} />;
