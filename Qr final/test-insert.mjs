import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function testInsert() {
    // Get a menu item first to guarantee we have one
    const { data: item } = await supabase.from('menu_items').select('id, name, price, restaurant_id').limit(1).single();
    if (!item) { console.log("No menu items at all"); return; }

    const payload = {
        restaurant_id: item.restaurant_id,
        customer_name: 'Test Customer',
        customer_phone: '1234567890',
        table_number: '1',
        total_amount: 100,
        status: 'pending',
        payment_status: 'unpaid',
        payment_method: 'counter'
    };

    const { data: order, error: orderErr } = await supabase.from('orders').insert(payload).select().single();
    if (orderErr) {
        console.error("Order Insert Error", orderErr);
        return;
    } 

    const itemPayload = {
        order_id: order.id,
        menu_item_id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1
    };

    const { data: orderItem, error: itemErr } = await supabase.from('order_items').insert(itemPayload);
    if (itemErr) {
        console.error("Order Item Insert Error", itemErr);
    } else {
        console.log("Success inserting order and item!");
    }
}
testInsert();
