export async function handle({ resolve, event }) {
    try {
        

        return await resolve(event)
    } catch (error) {
        console.log(error)
    }
}