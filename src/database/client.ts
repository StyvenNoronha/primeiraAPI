import {drizzle} from 'drizzle-orm/node-postgres'
import { env } from 'node:process'
export const db = drizzle('postgresql://postgres:postgres@localhost:5432/desafio')