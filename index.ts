import { exit } from "node:process"
import { parseInput, validateInput } from "./lib/validators.ts"

const args = process.argv.slice(2)
let input

try {
  validateInput(args)
  input = parseInput(args)
} catch (err: unknown) {
  console.log((err as Error).message)
  exit(-1)
}

console.log(`Advent of Code ${input.year}`)
console.log(`Loading Day ${input.day}...`)


