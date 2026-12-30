import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { validate } from './env.validation.js';

describe('validate environment variables', () => {
  it('should return valid config with REDIS_PORT as a number', () => {
    const config = {
      DATABASE_URL: 'postgres://postgres:postgres@localhost:5432/internship',
      REDIS_HOST: 'localhost',
      REDIS_PORT: '6379',
    };

    const result = validate(config);

    expect(result.REDIS_PORT).toBe(6379);
    expect(typeof result.REDIS_PORT).toBe('number');
  });

  it('should throw when DATABASE_URL is missing', () => {
    const config = {
      REDIS_HOST: 'localhost',
      REDIS_PORT: '6379',
    };

    expect(() => validate(config)).toThrow();
  });

  it('should throw when REDIS_PORT is not a number', () => {
    const config = {
      DATABASE_URL: 'postgres://postgres:postgres@localhost:5432/internship',
      REDIS_HOST: 'localhost',
      REDIS_PORT: 'abc',
    };

    expect(() => validate(config)).toThrow();
  });

  it('should throw when REDIS_PORT exceeds the maximum value', () => {
    const config = {
      DATABASE_URL: 'postgres://postgres:postgres@localhost:5432/internship',
      REDIS_HOST: 'localhost',
      REDIS_PORT: '70000',
    };

    expect(() => validate(config)).toThrow();
  });
});