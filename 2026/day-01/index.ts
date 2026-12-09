import { resolve } from 'node:path'
import { loadFile } from '../../lib/helpers.ts'
import { checkResult } from '../../lib/validators.ts'

const samplePath = resolve(process.cwd(), 'samples/2026/day-01.txt')
const dataPath = resolve(process.cwd(), 'data/2026/day-01.txt')

function prepareIds(input: string[]): [string, number][] {
  const idWeights: Map<string, number> = new Map()

  for (let i = 0; i < input.length; i++) {
    if (input[i] === '') continue

    const currentCount = idWeights.get(input[i])
    if (typeof currentCount === 'undefined') {
      idWeights.set(input[i], 1)
    } else {
      idWeights.set(input[i], currentCount + 1)
    }
  }

  return idWeights.entries().toArray()
}

function findMostCommonIds(input: string[]): number[] {
  const commonIdEntries = prepareIds(input)
  commonIdEntries.sort((a: [string, number], b: [string, number]) => {
    if (a[1] < b[1]) {
      return 1
    } else if (a[1] > b[1]) {
      return -1
    } else {
      return 0
    }
  })

  const mostCommonIds = commonIdEntries
    .slice(0, 3)
    .map((idPair) => parseInt(idPair[0], 10))

  console.log(mostCommonIds)
  return mostCommonIds
}

function findLeastCommonIds(input: string[]): number[] {
  const commonIdEntries = prepareIds(input)

  commonIdEntries.sort((a: [string, number], b: [string, number]) => {
    if (a[1] < b[1]) {
      return -1
    } else if (a[1] > b[1]) {
      return 1
    } else {
      return 0
    }
  })

  const leastCommonIds = commonIdEntries
    .slice(0, 3)
    .map((idPair) => parseInt(idPair[0], 10))

  console.log(leastCommonIds)
  return leastCommonIds
}

async function testPart1(txt: string) {
  const ids = txt.split('\n')
  const mostCommonIds = findMostCommonIds(ids)
  const actual = mostCommonIds.reduce((prev, current) => prev * current)
  const expected = 186276
  checkResult(actual === expected, '"Test Part 1"')
}

async function solvePuzzlePart1(txt: string) {
  const ids = txt.split('\n')
  const mostCommonIds = findMostCommonIds(ids)
  const actual = mostCommonIds.reduce((prev, current) => prev * current)
  console.log(`💫 The answer for "Part 1" should be: ${actual}`)
}

async function testPart2(txt: string) {
  const ids = txt.split('\n')
  const mostCommonIds = findLeastCommonIds(ids)
  const actual = mostCommonIds.reduce((prev, current) => prev * current)
  const expected = 193050
  checkResult(actual === expected, '"Test Part 2"')
}

async function solvePuzzlePart2(txt: string) {
  const ids = txt.split('\n')
  const leastCommonIds = findLeastCommonIds(ids)
  const actual = leastCommonIds.reduce((prev, current) => prev * current)
  console.log(`💫 The answer for "Part 2" should be: ${actual}`)
}

export async function runTests() {
  console.log('Running Tests for Day 01 - 2026')
  console.log('...\n')

  // first load the sample file
  const txt = await loadFile(samplePath)

  if (typeof txt === 'undefined') {
    console.log(`Error in testPart1(): file input is not defined.`)
    return
  }

  if (typeof txt !== 'string' && txt.message) {
    console.log(`Error in testPart1(): ${txt.message}`)
    return
  }

  // console.log(txt)

  if (typeof txt !== 'string') {
    console.log(`Error in testPart1(): file input is not a string.`)
    return
  }

  await testPart1(txt)
  await testPart2(txt)
}

export async function solvePuzzles() {
  console.log('\nSolving Puzzles for Day 01 - 2026')
  console.log('...\n')

  // first load the sample file
  const txt = await loadFile(dataPath)

  if (typeof txt === 'undefined') {
    console.log(`Error in testPart1(): file input is not defined.`)
    return
  }

  if (typeof txt !== 'string' && txt.message) {
    console.log(`Error in testPart1(): ${txt.message}`)
    return
  }

  // console.log(txt)

  if (typeof txt !== 'string') {
    console.log(`Error in testPart1(): file input is not a string.`)
    return
  }

  await solvePuzzlePart1(txt)
  await solvePuzzlePart2(txt)
}
