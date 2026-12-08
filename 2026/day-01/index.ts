import assert from 'node:assert'
import { resolve } from 'node:path'
import { loadFile } from '../../lib/helpers.ts'

const samplePath = resolve(process.cwd(), 'samples/2026/day-01.txt')

async function testPart1() {
  // first load the sample file
  const txt = await loadFile(samplePath)

  if (txt && typeof txt !== 'string' && txt.message) {
    console.log(`Error in testPart1(): ${txt.message}`)
    console.log('Aborting')
    return
  }

  console.log(txt)

  assert(false, 'Expecting part 1 to be true')
}

async function testPart2() {
  assert(false, 'Expecting part 2 to be true')
}

export async function runTests() {
  console.log('Running Tests for Day 01 - 2026')
  console.log('...\n')

  await testPart1()
  await testPart2()
}

export async function solvePuzzles() {
  console.log('Solving Puzzles for Day 01 - 2026')
  console.log('...\n')
}
