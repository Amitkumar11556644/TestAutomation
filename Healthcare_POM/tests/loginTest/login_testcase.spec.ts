import {test} from "../../fixtures/baseFixtures"

test.describe('@multienv Login Test', () => {
    test('Login with different credentials', async ({PManager}) => {
        await PManager.loginpage.navigate(process.env.baseUrl!)
        await PManager.loginpage.login(process.env.users!.reception, process.env.staffPassword!)
        await PManager.loginpage.logout()
        await PManager.loginpage.navigate(process.env.baseUrl!)
        await PManager.loginpage.login(process.env.users!.doctor, process.env.staffPassword!)
        await PManager.loginpage.logout()
        await PManager.loginpage.navigate(process.env.baseUrl!)
        await PManager.loginpage.login(process.env.users!.nurse, process.env.staffPassword!)
        await PManager.loginpage.logout()
    })
})