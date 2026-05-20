import { LoggingMiddleware } from './logging.middleware';
import { Request, Response } from 'express';

describe('LoggingMiddleware', () => {
  let middleware: LoggingMiddleware;

  beforeEach(() => {
    middleware = new LoggingMiddleware();
  });

  it('should be defined', () => {
    expect(middleware).toBeDefined();
  });

  it('should invoke next and register event listener on finish', () => {
    const mockRequest = {
      ip: '127.0.0.1',
      method: 'GET',
      originalUrl: '/api/chat',
      get: jest.fn().mockReturnValue('MockAgent'),
    } as unknown as Request;

    const mockResponse = {
      on: jest.fn(),
      get: jest.fn().mockReturnValue(100),
      statusCode: 200,
    } as unknown as Response;

    const mockNext = jest.fn();

    middleware.use(mockRequest, mockResponse, mockNext);

    expect(mockNext).toHaveBeenCalled();
    expect(mockResponse.on).toHaveBeenCalledWith('finish', expect.any(Function));
  });
});
