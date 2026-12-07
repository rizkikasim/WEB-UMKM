import { useContext } from 'react'
import {
  articles as defaultArticles,
  aboutValues as defaultAboutValues,
  businessFacts as defaultBusinessFacts,
  categories as defaultCategories,
  faqItems as defaultFAQItems,
  galleryImages as defaultGallery,
  homeValues as defaultHomeValues,
  orderSteps as defaultOrderSteps,
  products as defaultProducts,
  services as defaultServices,
  type Article,
  type BusinessFact,
  type Category,
  type ContentEntry,
  type FAQEntry,
  type Product,
} from '../data'
import { cmsKey, pageDefaults, type PageId } from './definitions'
import { CmsContext } from './context'

function validProducts(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every((item) =>
    item && typeof item.id === 'string' && typeof item.name === 'string' &&
    typeof item.price === 'number' && typeof item.image === 'string',
  )
}

function validArticles(value: unknown): value is Article[] {
  return Array.isArray(value) && value.every((item) =>
    item && typeof item.id === 'string' && typeof item.title === 'string' &&
    typeof item.excerpt === 'string' && Array.isArray(item.body),
  )
}

function validCategories(value: unknown): value is Category[] {
  return Array.isArray(value) && value.every((item) =>
    item && typeof item.id === 'string' && typeof item.name === 'string' &&
    typeof item.image === 'string',
  )
}

function validGallery(value: unknown): value is typeof defaultGallery {
  return Array.isArray(value) && value.every((item) =>
    item && typeof item.src === 'string' && typeof item.alt === 'string',
  )
}

function validContentEntries(value: unknown): value is ContentEntry[] {
  return Array.isArray(value) && value.every((item) =>
    item && typeof item.id === 'string' && typeof item.title === 'string' &&
    typeof item.text === 'string' &&
    (item.detail === undefined || typeof item.detail === 'string') &&
    (item.number === undefined || typeof item.number === 'string'),
  )
}

function validFAQItems(value: unknown): value is FAQEntry[] {
  return Array.isArray(value) && value.every((item) =>
    item && typeof item.id === 'string' && typeof item.question === 'string' &&
    typeof item.answer === 'string',
  )
}

function validBusinessFacts(value: unknown): value is BusinessFact[] {
  return Array.isArray(value) && value.every((item) =>
    item && typeof item.id === 'string' && typeof item.label === 'string' &&
    typeof item.value === 'string',
  )
}

export function useCms() {
  const value = useContext(CmsContext)
  if (!value) throw new Error('useCms harus digunakan di dalam CmsProvider.')
  return value
}

export function useCmsPage(page: PageId) {
  const { documents } = useCms()
  const saved = documents[cmsKey(page)]
  return {
    ...pageDefaults[page],
    ...(saved && typeof saved === 'object' && !Array.isArray(saved)
      ? saved as Record<string, string>
      : {}),
  }
}

export function useCmsCollections() {
  const { documents } = useCms()
  const products = documents['collection:products']
  const articles = documents['collection:articles']
  const categories = documents['collection:categories']
  const gallery = documents['collection:gallery']
  const homeValues = documents['collection:homeValues']
  const orderSteps = documents['collection:orderSteps']
  const faqItems = documents['collection:faqItems']
  const services = documents['collection:services']
  const aboutValues = documents['collection:aboutValues']
  const businessFacts = documents['collection:businessFacts']

  return {
    products: validProducts(products) ? products : defaultProducts,
    articles: validArticles(articles) ? articles : defaultArticles,
    categories: validCategories(categories) ? categories : defaultCategories,
    gallery: validGallery(gallery) ? gallery : defaultGallery,
    homeValues: validContentEntries(homeValues) ? homeValues : defaultHomeValues,
    orderSteps: validContentEntries(orderSteps) ? orderSteps : defaultOrderSteps,
    faqItems: validFAQItems(faqItems) ? faqItems : defaultFAQItems,
    services: validContentEntries(services) ? services : defaultServices,
    aboutValues: validContentEntries(aboutValues) ? aboutValues : defaultAboutValues,
    businessFacts: validBusinessFacts(businessFacts) ? businessFacts : defaultBusinessFacts,
  }
}
