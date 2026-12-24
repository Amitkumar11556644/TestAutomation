import {test as base} from '@playwright/test'
import { PageManager } from '../pages/common/pageManager'

type MyFixture = {
    PManager : PageManager
}

export const test = base.extend<MyFixture>({
    PManager: async ({ page }, use) => {
        const pageManager = new PageManager(page)
        await use(pageManager)
    }

})