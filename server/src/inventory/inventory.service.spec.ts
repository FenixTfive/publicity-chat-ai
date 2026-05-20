import { Test, TestingModule } from '@nestjs/testing';
import { InventoryService } from './inventory.service';
import * as XLSX from 'xlsx';

jest.mock('fs', () => {
  const original = jest.requireActual('fs');
  return {
    ...original,
    existsSync: jest.fn().mockReturnValue(true),
  };
});

jest.mock('xlsx', () => {
  const original = jest.requireActual('xlsx');
  return {
    ...original,
    readFile: jest.fn().mockReturnValue({
      SheetNames: ['Sheet1'],
      Sheets: {
        Sheet1: {}
      }
    }),
    utils: {
      ...original.utils,
      sheet_to_json: jest.fn().mockReturnValue([
        {
          SpaceID: 'TEST-001',
          LocationName: 'Times Square Billboard',
          Address: '123 Broadway, NY',
          Dimensions: '10x20',
          FormatType: 'Digital',
          MonthlyPrice: 5000,
          Status: 'Rented',
          NextAvailableDate: '2026-12-01',
          Promotions: 'None',
          ClientName: 'CONFIDENTIAL_CLIENT', // SENSITIVE
          ContactPhone: '555-1234', // SENSITIVE
          ContractValue: 4000, // SENSITIVE
          InternalNotes: 'CONFIDENTIAL_NOTE' // SENSITIVE
        }
      ])
    }
  };
});

describe('InventoryService', () => {
  let service: InventoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InventoryService],
    }).compile();

    service = module.get<InventoryService>(InventoryService);
    // Explicitly set paths and invoke loaded dataset
    (service as any).filePath = 'mock-path.xlsx';
    service.loadInventory();
  });

  it('should compile and load mock items', () => {
    const publicInventory = service.getPublicInventory();
    expect(publicInventory).toBeDefined();
    expect(publicInventory.length).toBe(1);
    
    const firstItem = publicInventory[0];
    expect(firstItem.spaceId).toBe('TEST-001');
    expect(firstItem.locationName).toBe('Times Square Billboard');
    expect(firstItem.monthlyPrice).toBe(5000);
    expect(firstItem.status).toBe('Rented');
  });

  it('should STRICTLY strip out all sensitive database fields in memory', () => {
    const publicInventory = service.getPublicInventory();
    const firstItem: any = publicInventory[0];

    // Assert public parameters are present
    expect(firstItem.spaceId).toBe('TEST-001');

    // Assert sensitive parameters are completely undefined
    expect(firstItem.ClientName).toBeUndefined();
    expect(firstItem.clientName).toBeUndefined();
    expect(firstItem.ContactPhone).toBeUndefined();
    expect(firstItem.contactPhone).toBeUndefined();
    expect(firstItem.ContractValue).toBeUndefined();
    expect(firstItem.contractValue).toBeUndefined();
    expect(firstItem.InternalNotes).toBeUndefined();
    expect(firstItem.internalNotes).toBeUndefined();
  });

  it('should generate a formatted string context for LLM prompt context injection', () => {
    const contextString = service.getInventoryContextString();
    expect(contextString).toContain('TEST-001');
    expect(contextString).toContain('Times Square Billboard');
    expect(contextString).toContain('Cost: $5000/month');
    
    // Ensure sensitive info is NOT present in the context string
    expect(contextString).not.toContain('CONFIDENTIAL_CLIENT');
    expect(contextString).not.toContain('CONFIDENTIAL_NOTE');
  });
});
