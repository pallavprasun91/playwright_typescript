import fs from 'fs';
import {log} from './logger';
import {parse} from 'csv-parse/sync';

function readCSVFile(filePath: string): any[] {
    const fileContent = fs.readFileSync(filePath, {encoding: 'utf-8'});
    const csvDataArr=parse(fileContent,{
        columns: true,
        skip_empty_lines: true,
        trim: true
    });
    return csvDataArr;
}