// 器材借还系统 - 数据管理模块

// 初始库存数据
const INITIAL_INVENTORY = [
    {name: "绳索装备展架", qty: 2, unit: "块"},
    {name: "山岳救援头盔", qty: 10, unit: "顶"},
    {name: "头灯", qty: 10, unit: "盏"},
    {name: "止坠器", qty: 20, unit: "个"},
    {name: "万向节、旋转环", qty: 4, unit: "个"},
    {name: "1米钢缆锚索", qty: 2, unit: "条"},
    {name: "12孔分力板", qty: 7, unit: "块"},
    {name: "8孔分力板", qty: 4, unit: "块"},
    {name: "4孔分力板", qty: 1, unit: "块"},
    {name: "螺栓分力板", qty: 1, unit: "块"},
    {name: "通过绳结滑轮", qty: 1, unit: "个"},
    {name: "万向可释放套装滑轮组", qty: 2, unit: "条"},
    {name: "O型三段自动锁", qty: 186, unit: "把"},
    {name: "二段自动锁", qty: 70, unit: "把"},
    {name: "球型三段锁", qty: 40, unit: "把"},
    {name: "开口圆环", qty: 6, unit: "个"},
    {name: "6cm梅陇O型牛尾连接锁", qty: 10, unit: "个"},
    {name: "滑轮锁扣", qty: 9, unit: "个"},
    {name: "扭曲锁", qty: 4, unit: "把"},
    {name: "担架吊运连接带", qty: 2, unit: "条"},
    {name: "多用途锚点扁带", qty: 8, unit: "条"},
    {name: "绳索保护套", qty: 10, unit: "个"},
    {name: "拐角防磨器", qty: 1, unit: "个"},
    {name: "直角防磨器", qty: 2, unit: "个"},
    {name: "他救三角安全吊带", qty: 2, unit: "套"},
    {name: "100米绳索收纳包", qty: 19, unit: "个"},
    {name: "救生衣", qty: 12, unit: "套"},
    {name: "对讲机套装", qty: 1, unit: "套"},
    {name: "摄像机", qty: 5, unit: "台"},
    {name: "救生抛投器", qty: 1, unit: "套"},
    {name: "ID", qty: 21, unit: "个"},
    {name: "CMC", qty: 5, unit: "个"},
    {name: "半身吊带", qty: 11, unit: "套"},
    {name: "全身吊带", qty: 10, unit: "套"},
    {name: "万象双滑轮", qty: 6, unit: "个"},
    {name: "万象单滑轮", qty: 5, unit: "个"},
    {name: "机械抓结", qty: 3, unit: "个"},
    {name: "鸭嘴", qty: 2, unit: "个"},
    {name: "8字环", qty: 16, unit: "个"},
    {name: "短连接锁", qty: 10, unit: "个"},
    {name: "扁带", qty: 36, unit: "条"},
    {name: "脚踏带", qty: 10, unit: "条"},
    {name: "墙脚保护器", qty: 2, unit: "个"},
    {name: "收绳地布", qty: 4, unit: "张"},
    {name: "开口扁带", qty: 2, unit: "条"},
    {name: "垫布", qty: 9, unit: "张"},
    {name: "红犀牛锚点", qty: 4, unit: "条"},
    {name: "攀索锤", qty: 1, unit: "把"},
    {name: "100m绳", qty: 12, unit: "条"},
    {name: "50m绳", qty: 39, unit: "条"},
    {name: "3倍力系统", qty: 11, unit: "套"},
    {name: "电钻", qty: 1, unit: "套"},
    {name: "船形担架", qty: 2, unit: "把"},
    {name: "多维度向量水域救援钩", qty: 5, unit: "个"},
    {name: "旗帜", qty: 85, unit: "把"},
    {name: "口哨", qty: 20, unit: "个"},
    {name: "秒表", qty: 33, unit: "个"},
    {name: "高音喇叭", qty: 32, unit: "把"},
    {name: "岩锤岩钉收纳袋", qty: 4, unit: "个"}
];

// 获取当前库存
function getInventory() {
    const stored = localStorage.getItem('inventory');
    if (stored) {
        return JSON.parse(stored);
    }
    return JSON.parse(JSON.stringify(INITIAL_INVENTORY));
}

// 保存库存
function saveInventory(inventory) {
    localStorage.setItem('inventory', JSON.stringify(inventory));
}

// 借出物品
function borrowItems(items) {
    const inventory = getInventory();
    const results = [];
    
    for (const item of items) {
        const invItem = inventory.find(i => i.name === item.name);
        if (invItem) {
            invItem.qty = Math.max(0, invItem.qty - item.qty);
            results.push({name: item.name, qty: item.qty, success: true});
        } else {
            results.push({name: item.name, qty: item.qty, success: false, error: '物品不存在'});
        }
    }
    
    saveInventory(inventory);
    return results;
}

// 归还物品
function returnItems(items) {
    const inventory = getInventory();
    const results = [];
    
    for (const item of items) {
        const invItem = inventory.find(i => i.name === item.name);
        if (invItem) {
            invItem.qty += item.qty;
            results.push({name: item.name, qty: item.qty, success: true});
        } else {
            inventory.push({name: item.name, qty: item.qty, unit: '个'});
            results.push({name: item.name, qty: item.qty, success: true, new: true});
        }
    }
    
    saveInventory(inventory);
    return results;
}

// ==================== 借还记录管理 ====================

// 获取所有记录
function getRecords() {
    const stored = localStorage.getItem('borrowReturnRecords');
    if (stored) {
        return JSON.parse(stored);
    }
    return [];
}

// 添加记录
function addRecord(record) {
    const records = getRecords();
    records.unshift({
        id: Date.now(),
        type: record.type,
        items: record.items,
        team: record.team,
        name: record.name,
        phone: record.phone,
        time: record.time || new Date().toLocaleString('zh-CN')
    });
    if (records.length > 200) {
        records.pop();
    }
    localStorage.setItem('borrowReturnRecords', JSON.stringify(records));
    return records[0];
}

// 获取借出记录
function getBorrowRecords() {
    return getRecords().filter(r => r.type === 'borrow');
}

// 获取归还记录
function getReturnRecords() {
    return getRecords().filter(r => r.type === 'return');
}

// 清空所有记录
function clearRecords() {
    localStorage.removeItem('borrowReturnRecords');
}
