import { Category, CategoryWithStats, CreateCategoryData, UpdateCategoryData } from '../entities/Category';

export interface CategoryRepository {
  findAll(): Promise<CategoryWithStats[]>;
  findById(id: string): Promise<Category | null>;
  create(data: CreateCategoryData): Promise<Category>;
  update(data: UpdateCategoryData): Promise<Category>;
  delete(id: string): Promise<void>;
}