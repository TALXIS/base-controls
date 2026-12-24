import { IDatasetControlStore } from '@talxis/frontend'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const COURSES = [
    { Value: 1, Label: 'Starter', Color: '#038387' },
    { Value: 2, Label: 'Main', Color: '#ca5010' },
    { Value: 3, Label: 'Dessert', Color: '#b4236c' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Recipe', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'course', displayName: 'Course', dataType: DataTypes.OptionSet, metadata: { OptionSet: COURSES }, visualSizeFactor: 100 },
    { name: 'minutes', displayName: 'Minutes', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
    { name: 'ingredients', displayName: 'Ingredients', dataType: DataTypes.SingleLineText, visualSizeFactor: 280 },
]

const RECIPES = [
    { recipeid: 'r1', name: 'Lemon risotto', course: 2, minutes: 35, ingredients: 'Rice, lemon, parmesan' },
    { recipeid: 'r2', name: 'Beetroot carpaccio', course: 1, minutes: 20, ingredients: 'Beetroot, goat cheese, walnuts' },
    { recipeid: 'r3', name: 'Plum dumplings', course: 3, minutes: 50, ingredients: 'Plums, curd cheese, butter' },
    { recipeid: 'r4', name: 'Mushroom goulash', course: 2, minutes: 45, ingredients: 'Mushrooms, onion, paprika' },
    { recipeid: 'r5', name: 'Lemon tart', course: 3, minutes: 60, ingredients: 'Lemon, eggs, butter' },
]

export const loadRecipes = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: RECIPES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'recipeid', PrimaryNameAttribute: 'name', LogicalName: 'recipe', QuickFindColumns: ['name', 'ingredients'] },
    }),
})
