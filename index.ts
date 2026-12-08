import { exit } from "node:process"
import { existsSync } from "node:fs"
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
console.log(`Loading Day ${input.day}...\n`)

// Check data and code files
const codePath = `./${input.year}/day-${input.day}/index.ts`
const samplePath = `./samples/${input.year}/day-${input.day}.txt`
const dataPath = `./data/${input.year}/day-${input.day}.txt`

if (!existsSync(codePath)) {
  console.log(`Error: Path for code doesn't exists: ${codePath}`)
  exit(-1)
}

if (!existsSync(samplePath)) {
  console.log(`Error: Path for sample data doesn't exists: ${samplePath}`)
  exit(-1)
}

if (!existsSync(dataPath)) {
  console.log(`Error: Path for data doesn't exists: ${dataPath}`)
  exit(-1)
}

let mod

try {
  mod = await import(codePath)
} catch (err) {
  console.log(`Error while opening Module for day ${input.day} on year ${input.year}.`)
  console.log((err as Error).message)
  exit(-1)
}

{
  await mod.runTests()
  await mod.solvePuzzles()
}
