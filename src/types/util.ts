import type { Snowflake } from 'discord-api-types/v10';

export type ISO8601 = string;

export type UnixTimestamp = number;

export type Token = string;

export type Fingerprint = `${Snowflake}.${string}`;
