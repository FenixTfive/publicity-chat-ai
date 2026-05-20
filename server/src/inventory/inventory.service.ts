import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as XLSX from 'xlsx';
import * as path from 'path';
import * as fs from 'fs';
import { BillboardPublic } from '../shared/types';

@Injectable()
export class InventoryService implements OnModuleInit {
  private readonly logger = new Logger(InventoryService.name);
  private inventory: BillboardPublic[] = [];
  private filePath: string;

  onModuleInit() {
    // Try multiple paths to resolve where inventory.xlsx sits depending on execution environment
    const pathsToTry = [
      path.join(process.cwd(), 'inventory.xlsx'),
      path.join(process.cwd(), 'server', 'inventory.xlsx'),
      path.join(__dirname, '..', '..', 'inventory.xlsx'),
      path.join(__dirname, '..', '..', '..', 'inventory.xlsx')
    ];

    for (const p of pathsToTry) {
      if (fs.existsSync(p)) {
        this.filePath = p;
        break;
      }
    }

    if (!this.filePath) {
      this.logger.warn('inventory.xlsx file not found on startup. Initializing empty database.');
      return;
    }

    this.loadInventory();
  }

  /**
   * Load and sanitize inventory from Excel spreadsheet
   */
  public loadInventory(): void {
    try {
      if (!this.filePath || !fs.existsSync(this.filePath)) {
        this.logger.error(`Excel database not found at path: ${this.filePath}`);
        return;
      }

      const workbook = XLSX.readFile(this.filePath);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      
      // Parse raw records as JSON
      const rawRecords: any[] = XLSX.utils.sheet_to_json(sheet);

      // CRITICAL: Strip out confidential columns and map only public fields
      this.inventory = rawRecords.map((row) => {
        return {
          spaceId: String(row.SpaceID || row.spaceId || '').trim(),
          locationName: String(row.LocationName || row.locationName || '').trim(),
          address: String(row.Address || row.address || '').trim(),
          dimensions: String(row.Dimensions || row.dimensions || '').trim(),
          formatType: String(row.FormatType || row.formatType || '').trim(),
          monthlyPrice: Number(row.MonthlyPrice || row.monthlyPrice || 0),
          status: (String(row.Status || row.status || '').trim() as 'Available' | 'Rented') || 'Available',
          nextAvailableDate: String(row.NextAvailableDate || row.nextAvailableDate || '').trim(),
          promotions: row.Promotions || row.promotions ? String(row.Promotions || row.promotions).trim() : 'None',
        };
      });

      this.logger.log(`Successfully loaded & sanitized ${this.inventory.length} billboard listings from Excel.`);
    } catch (error) {
      this.logger.error('Failed to load Excel inventory database', error.stack);
    }
  }

  /**
   * Retrieves the current list of publicly shareable billboards
   */
  getPublicInventory(): BillboardPublic[] {
    return this.inventory;
  }

  /**
   * Formats the public inventory into a concise text-block for LLM prompt context injection
   */
  getInventoryContextString(): string {
    if (this.inventory.length === 0) {
      return "No advertising inventory is currently available.";
    }

    return this.inventory
      .map((item) => {
        return `[ID: ${item.spaceId}] ${item.locationName} at ${item.address} | Format: ${item.formatType} | Size: ${item.dimensions} | Cost: $${item.monthlyPrice}/month | Availability: ${item.status} (Next Open: ${item.nextAvailableDate}) | Promotions: ${item.promotions}`;
      })
      .join('\n');
  }
}
