interface Category{
id?:number,
title?:string,
source?:string
}

interface CategoriesState{
    categories:Category[]
}

export type {Category,CategoriesState}