type InputType = {
  day: string,
  year: string,
}

export function validateInput(args: string[]) {
  const yearPattern = /(?<![\d.,-])\d{4}(?![\d.,-])/
  const dayPattern = /(?<![\d.,-])\d{2}(?![\d.,-])/

  if (args.length !== 2) {
    throw Error('Invalid arguments')
  }

  if (!yearPattern.test(args[0])) {
    throw Error(`Invalid argument for the year: Expecting the year you want to play in the format YYYY like 2026. Got ${args[0]}`)
  }

  const year = parseInt(args[0], 10)
  if (year < 2015 || year > 2026) {
    throw Error(`Invalid argument for the year: The year must lie between 2015 and 2026.`)
  }

  if (!dayPattern.test(args[1])) {
    throw Error(`Invalid argument for the day: Expecting the day of December you want to play 01 - 25 as an input. Got ${args[1]}`)
  }

  const day = parseInt(args[1], 10)
  if (day < 1 || day > 25) {
    throw Error(`Invalid argument for the day: The day must lie between 01 and 25.`)
  }
}

export function parseInput(args: string[]): InputType {
  return {
    day: args[1],
    year: args[0],
  }
}

export function checkResult(condition: boolean, msg: string) {
  if (condition) {
    console.log(`🥳 Condition for ${msg} was successful.`)
  } else {
    console.log(`💩 Condition for ${msg} was not successful.`)
  }
}
