import { Test, TestingModule } from '@nestjs/testing';
import { ChatService } from '../chat.service';
import { InventoryService } from '../../inventory/inventory.service';
import { GeminiAdapter } from '../llm/gemini.adapter';
import { OpenAIAdapter } from '../llm/openai.adapter';
import { ClaudeAdapter } from '../llm/claude.adapter';

describe('ChatService', () => {
  let service: ChatService;
  let mockInventoryService: any;
  let mockGeminiAdapter: any;
  let mockOpenAiAdapter: any;
  let mockClaudeAdapter: any;

  beforeEach(async () => {
    mockInventoryService = {
      getInventoryContextString: jest.fn().mockReturnValue('Mock Inventory Data Context'),
    };
    
    mockGeminiAdapter = {
      generateResponse: jest.fn().mockResolvedValue('Gemini Response Mock'),
    };

    mockOpenAiAdapter = {
      generateResponse: jest.fn().mockResolvedValue('OpenAI Response Mock'),
    };

    mockClaudeAdapter = {
      generateResponse: jest.fn().mockResolvedValue('Claude Response Mock'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChatService,
        { provide: InventoryService, useValue: mockInventoryService },
        { provide: GeminiAdapter, useValue: mockGeminiAdapter },
        { provide: OpenAIAdapter, useValue: mockOpenAiAdapter },
        { provide: ClaudeAdapter, useValue: mockClaudeAdapter },
      ],
    }).compile();

    service = module.get<ChatService>(ChatService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should route chat requests to the default Gemini Adapter when no env is configured', async () => {
    process.env.AI_PROVIDER = 'gemini';
    const payload = {
      message: 'Hello, what billboards are available?',
      history: [],
    };
    
    const result = await service.processChatMessage(payload);
    
    expect(result.response).toBe('Gemini Response Mock');
    expect(mockGeminiAdapter.generateResponse).toHaveBeenCalled();
    expect(mockInventoryService.getInventoryContextString).toHaveBeenCalled();
  });

  it('should route chat requests to OpenAI Adapter when provider is set to openai', async () => {
    process.env.AI_PROVIDER = 'openai';
    const payload = {
      message: 'Hi',
      history: [],
    };
    
    const result = await service.processChatMessage(payload);
    
    expect(result.response).toBe('OpenAI Response Mock');
    expect(mockOpenAiAdapter.generateResponse).toHaveBeenCalled();
  });

  it('should route chat requests to Claude Adapter when provider is set to claude', async () => {
    process.env.AI_PROVIDER = 'claude';
    const payload = {
      message: 'Hi',
      history: [],
    };
    
    const result = await service.processChatMessage(payload);
    
    expect(result.response).toBe('Claude Response Mock');
    expect(mockClaudeAdapter.generateResponse).toHaveBeenCalled();
  });
});
