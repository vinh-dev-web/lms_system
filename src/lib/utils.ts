import { clsx, type ClassValue } from "clsx"
import { resolve } from "path"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
export function formateDate(date:Date | string): string{
  return new Intl.DateTimeFormat("vi-VN",{
    day:"2-digit",
    month:"2-digit",
    year:"numeric"
  }).format(new Date(date))

}
export function sleep(ms:number){
  return new Promise((resolve) => setTimeout(resolve,ms))
}
export function capitalizeFirstLetter(str:string){
  return str.charAt(0).toUpperCase() + str.slice(1).toLocaleLowerCase()
}