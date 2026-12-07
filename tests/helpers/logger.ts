import {test} from '@playwright/test'
import chalk from 'chalk';

type Level= "log"|"info"| "warn"|"error";

export async function log(level:Level, message:string)
{
const plainLine=`[${level.toUpperCase()}]:${message}`;
let coloredLine=plainLine;
}