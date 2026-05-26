import { err, ok } from "neverthrow";
import type { Result as NeverthrowResult } from "neverthrow";

export type Result<E, T> = NeverthrowResult<T, E>;

export const Ok = <T, E = never>(value: T): Result<E, T> => ok<T, E>(value);
export const Err = <E, T = never>(error: E): Result<E, T> => err<T, E>(error);

// Backward compatibility layer for existing use-cases/tests.
export class Left<L, R> {
  readonly value: L;
  readonly result: Result<L, R>;

  constructor(value: L) {
    this.value = value;
    this.result = Err<L, R>(value);
  }

  isRight(): this is Right<L, R> {
    return false;
  }

  isLeft(): this is Left<L, R> {
    return true;
  }
}

export class Right<L, R> {
  readonly value: R;
  readonly result: Result<L, R>;

  constructor(value: R) {
    this.value = value;
    this.result = Ok<R, L>(value);
  }

  isRight(): this is Right<L, R> {
    return true;
  }

  isLeft(): this is Left<L, R> {
    return false;
  }
}

export type Either<L, R> = Left<L, R> | Right<L, R>;

export const left = <L, R>(value: L): Either<L, R> => new Left(value);
export const right = <L, R>(value: R): Either<L, R> => new Right(value);
