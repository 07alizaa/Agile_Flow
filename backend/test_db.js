const db = require('./src/config/db');
async function test() {
    try {
        const res = await db.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
        console.log('Tables:', res.rows.map(t => t.table_name));
        
        const tasksCols = await db.query("SELECT column_name, data_type, is_nullable FROM information_schema.columns WHERE table_name = 'tasks' ORDER BY ordinal_position");
        console.log('Tasks Table Details:');
        tasksCols.rows.forEach(r => console.log(`${r.column_name} | ${r.data_type} | Nullable: ${r.is_nullable}`));



    } catch (err) {
        console.error('Error:', err);
    } finally {
        process.exit();
    }
}
test();
