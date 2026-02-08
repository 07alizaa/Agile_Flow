const db = require('./src/config/db');
async function test() {
    try {
        const tasksCols = await db.query("SELECT column_name, is_nullable FROM information_schema.columns WHERE table_name = 'tasks'");
        console.log('--- TASKS SCHEMA ---');
        tasksCols.rows.forEach(r => {
            console.log(`${r.column_name}: ${r.is_nullable}`);
        });
    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
}
test();
