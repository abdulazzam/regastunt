import { compare } from "bcrypt"

export const comparehash = (password: string, hashPassword?: string) => {
  return new Promise(async (resolve, reject) => {
    compare(password, hashPassword || "", (err, result) => {
      result ? resolve(result) : reject(err)
    })
  })
}