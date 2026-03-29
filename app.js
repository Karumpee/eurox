// Mock Executive Data
const dashboardData = {
    sales: {
        target: 250000000,
        actual: 213000000,
        yoy: 12.5,
        mom: -2.1,
        status: 'positive',
        details: [
            { period: 'Q1', target: 60000000, actual: 65000000 },
            { period: 'Q2', target: 60000000, actual: 58000000 },
            { period: 'Q3', target: 65000000, actual: 62000000 },
            { period: 'Q4', target: 65000000, actual: 28000000 } // In progress
        ],
        offlineOnline: [
            { channel: 'หน้าร้าน และ ตัวแทนจำหน่าย (Offline B2B/B2C)', revenue: 144840000, percentage: 68 },
            { channel: 'ช่องทางออนไลน์ และ โซเชียล (Online E-Commerce)', revenue: 68160000, percentage: 32 }
        ]
    },
    branches: [
        { name: 'สาขากรุงเทพฯและปริมณฑล', revenue: 95000000, target: 100000000, yoy: 15.2 },
        { name: 'สาขาภาคเหนือ (เชียงใหม่)', revenue: 45000000, target: 40000000, yoy: 22.4 },
        { name: 'สาขาภาคอีสาน (ขอนแก่น)', revenue: 38000000, target: 45000000, yoy: -4.5 },
        { name: 'สาขาภาคใต้ (หาดใหญ่)', revenue: 35000000, target: 35000000, yoy: 8.0 }
    ],
    competitors: [
        { name: 'Makita (Thailand)', revenue: 420000000, marketShare: 28, yoy: 5.2 },
        { name: 'Bosch (Thailand)', revenue: 380000000, marketShare: 25, yoy: 3.8 },
        { name: 'Eurox (แบรนด์ของเรา)', revenue: 213000000, marketShare: 14, yoy: 12.5 },
        { name: 'PUMPKIN', revenue: 190000000, marketShare: 12, yoy: -2.0 },
        { name: 'Stanley', revenue: 150000000, marketShare: 10, yoy: 4.1 }
    ],
    inventory: {
        totalSpace: 10000, // sqm
        usedSpace: 8500, // sqm
        nonMovingValue: 15000000, // THB
        nonMovingSpaceRequired: 2500, // sqm
        spaceImpactRatio: 2500 / 10000 * 100, // 25%
        yoy: -12.5, // Bad, more non-moving items
        mom: -5.2, // Near negative/warning
        status: 'warning',
        details: [
            { category: 'อะไหล่ปืนลม (เก่า)', value: 5000000, space: 800 },
            { category: 'เครื่องปั่นไฟ (ตกรุ่น)', value: 8000000, space: 1200 },
            { category: 'อุปกรณ์พ่นสี (บรรจุภัณฑ์ชำรุด)', value: 2000000, space: 500 }
        ]
    },
    expenses: {
        total: 42000000, // 42 Million THB
        budget: 40000000,
        yoy: -5.0, // expenses grew by 5% over target
        mom: -1.2,
        status: 'negative',
        details: [
            { category: 'งบการตลาด', amount: 15000000, status: 'warning' },
            { category: 'ต้นทุนการขนส่ง', amount: 12000000, status: 'negative' },
            { category: 'เงินเดือน/โบนัส', amount: 10000000, status: 'positive' },
            { category: 'อื่นๆ', amount: 5000000, status: 'positive' }
        ]
    },
    keyAccounts: {
        totalCustomers: 450,
        topRevenueContribution: 65, // %
        yoy: 12.0,
        mom: 4.5,
        status: 'positive',
        details: [
            { name: 'ไทวัสดุ (กลุ่มเซ็นทรัล)', revenue: 45000000, growth: 15 },
            { name: 'โฮมโปร (HomePro)', revenue: 38000000, growth: 8 },
            { name: 'โกลบอลเฮ้าส์ (Global House)', revenue: 22000000, growth: 22 },
            { name: 'ดูโฮม (Dohome)', revenue: 12000000, growth: -2 }
        ]
    },
    topProducts: {
        totalSKUs: 1200,
        yoy: 15.5,
        mom: 8.2,
        status: 'positive',
        details: [
            { name: 'ปืนยิงตะปูลม F50', units: 45000, revenue: 22500000 },
            { name: 'สว่านไร้สาย 20V', units: 32000, revenue: 48000000 },
            { name: 'ปั๊มลมโรตารี่ 50 ลิตร', units: 15000, revenue: 52500000 },
            { name: 'โดรนเพื่อการเกษตร SEGUMO', units: 450, revenue: 76500000 }
        ]
    },
    financials: {
        ebit: 18500000,
        ebt: 16200000,
        yoy: 15.2,
        mom: 3.4,
        status: 'positive',
        chartData: {
            labels: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
            ebitLine: [12.2, 14.4, 13.3, 16.6, 18.8, 15.5, 17.7, 19.9, 16.6, 18.8, 16.6, 18.5],
            ebtLine: [10.0, 12.2, 11.1, 14.4, 15.5, 13.3, 15.5, 17.7, 14.4, 16.6, 14.4, 16.2],
            revenueLine: [95, 102, 98, 115, 120, 105, 112, 125, 108, 119, 110, 125]
        }
    }
};

// Utilities
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', maximumFractionDigits: 0 }).format(amount);
};

const formatNumber = (num) => {
    return new Intl.NumberFormat('th-TH').format(num);
};

const renderGlobalYoYMOMStrip = () => {
    const s = dashboardData.sales;
    const f = dashboardData.financials;
    return `
        <div class="col-12" style="background: linear-gradient(90deg, var(--brand-dark) 0%, #1F2937 100%); border-radius: var(--radius-md); padding: 1.5rem 2.5rem; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2); margin-bottom: 0.5rem; animation: fadeUp 0.3s ease forwards;">
            <div style="color: white; display: flex; align-items: center; gap: 1.5rem;">
                <div style="background: rgba(229, 57, 53, 0.2); height: 50px; width: 50px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                    <i class="fas fa-rocket" style="font-size: 1.5rem; color: var(--brand-red);"></i>
                </div>
                <div>
                    <h3 style="margin: 0; font-size: 1.1rem; font-weight: 600; letter-spacing: 0.5px;">แถบสรุปการเติบโต (Global Growth)</h3>
                    <p style="margin: 0; font-size: 0.85rem; color: #9CA3AF; margin-top: 0.2rem;">ไฮไลท์เทียบผลประกอบการ YoY และ MoM ของบริษัท</p>
                </div>
            </div>
            <div style="display: flex; gap: 3rem; align-items: center;">
                <div style="text-align: right;">
                    <div style="font-size: 0.85rem; color: #9CA3AF; margin-bottom: 0.25rem;">รายได้รวม (Sales) YoY</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: ${s.yoy >= 0 ? '#10B981' : '#EF4444'};">${s.yoy >= 0 ? '+' : ''}${s.yoy}% <i class="fas fa-arrow-${s.yoy >= 0 ? 'up' : 'down'}" style="font-size: 1rem;"></i></div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 0.85rem; color: #9CA3AF; margin-bottom: 0.25rem;">รายได้รวม (Sales) MoM</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: ${s.mom >= 0 ? '#10B981' : 'var(--status-warning)'};">${s.mom >= 0 ? '+' : ''}${s.mom}% <i class="fas fa-arrow-${s.mom >= 0 ? 'up' : 'down'}" style="font-size: 1rem;"></i></div>
                </div>
                <div style="width: 1px; height: 40px; background: rgba(255,255,255,0.15);"></div>
                <div style="text-align: right;">
                    <div style="font-size: 0.85rem; color: #9CA3AF; margin-bottom: 0.25rem;">กำไรสุทธิ (EBIT) YoY</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: ${f.yoy >= 0 ? '#10B981' : '#EF4444'};">${f.yoy >= 0 ? '+' : ''}${f.yoy}% <i class="fas fa-arrow-${f.yoy >= 0 ? 'up' : 'down'}" style="font-size: 1rem;"></i></div>
                </div>
            </div>
        </div>
    `;
};

const getStatusColor = (status) => {
    if (status === 'positive') return 'var(--status-positive)';
    if (status === 'negative') return 'var(--status-negative)';
    if (status === 'warning') return 'var(--status-warning)';
    return '#6B7280';
};

const renderTrendBadge = (value, expectedHigherIsBetter = true) => {
    // If value is positive but implies a bad thing (e.g. expenses went up), 
    // we handle status manually in the data object. 
    // Here we just look at the sign for the arrow.
    const isPositiveVal = value >= 0;
    const arrow = isPositiveVal ? 'fa-arrow-up' : 'fa-arrow-down';
    let badgeClass = 'warning';
    
    // For simplicity, we define:
    // + value & higher is better -> positive
    // - value & higher is better -> negative
    // + value & higher is worse  -> negative
    // - value & higher is worse  -> positive
    
    if (expectedHigherIsBetter) {
        if (value >= 0) badgeClass = 'positive';
        else if (value > -5) badgeClass = 'warning';
        else badgeClass = 'negative';
    } else {
        if (value <= 0) badgeClass = 'positive';
        else if (value < 5) badgeClass = 'warning';
        else badgeClass = 'negative';
    }

    return `<span class="trend-badge ${badgeClass}"><i class="fas ${arrow}"></i> ${Math.abs(value).toFixed(1)}%</span>`;
};

// Component Renderers
const renderSalesWidget = () => {
    const d = dashboardData.sales;
    const percentAchieved = (d.actual / d.target) * 100;
    const isOverTarget = percentAchieved >= 100;
    const progressColor = isOverTarget ? 'var(--status-positive)' : 'var(--status-warning)';

    return `
        <div class="widget col-8" onclick="openModal('sales')">
            <div class="widget-header">
                <span class="widget-title">เป้าหมายยอดขาย vs ผลประกอบการ (Sales vs Target)</span>
                <div class="widget-icon"><i class="fas fa-chart-line"></i></div>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 1.5rem;">
                <div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">ผลประกอบการจริง (Actual)</div>
                    <div class="widget-value positive">${formatCurrency(d.actual)}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">เป้าหมาย (Target)</div>
                    <div style="font-size: 1.25rem; font-weight: 600;">${formatCurrency(d.target)}</div>
                </div>
            </div>

            <div style="margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.5rem; font-weight: 600;">
                    <span>เปอร์เซ็นต์ความสำเร็จ</span>
                    <span style="color: ${progressColor}">${percentAchieved.toFixed(1)}%</span>
                </div>
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${Math.min(percentAchieved, 100)}%; background-color: ${progressColor};"></div>
                </div>
            </div>

            <div class="comparisons">
                <div>YoY: ${renderTrendBadge(d.yoy, true)}</div>
                <div>MoM: ${renderTrendBadge(d.mom, true)}</div>
            </div>
            <div class="click-indicator">คลิกดูรายละเอียด <i class="fas fa-chevron-right"></i></div>
        </div>
    `;
};

const renderBranchesWidget = () => {
    const data = dashboardData.branches;
    return `
        <div class="col-12 widget" onclick="openModal('branches')" style="animation: fadeUp 0.4s ease forwards; cursor: pointer;">
            <div class="widget-header" style="margin-bottom: 1.5rem;">
                <span class="widget-title" style="display: flex; align-items: center;"><i class="fas fa-store" style="color: var(--brand-red); margin-right: 0.75rem; font-size: 1.25rem;"></i> เจาะลึกผลประกอบการแต่ละสาขา (Branches Performance Strip)</span>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem;">
                ${data.map(b => {
                    const percent = (b.revenue / b.target) * 100;
                    const isPositive = b.yoy >= 0;
                    return `
                        <div style="background: #F9FAFB; padding: 1.5rem; border-radius: var(--radius-md); border-top: 4px solid ${percent >= 100 ? '#10B981' : (percent >= 80 ? '#F59E0B' : '#EF4444')}">
                            <h4 style="margin: 0 0 0.5rem 0; color: var(--brand-dark); font-weight: 600;">${b.name}</h4>
                            <div style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.25rem;">${formatCurrency(b.revenue)}</div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.75rem;">
                                <span style="color: var(--text-secondary);">เป้า: ${formatCurrency(b.target)}</span>
                                <span style="color: ${isPositive ? '#10B981' : '#EF4444'}; font-weight: 600;">
                                    ${isPositive ? '+' : ''}${b.yoy}% YoY
                                </span>
                            </div>
                            <div class="progress-bar" style="height: 6px;">
                                <div class="progress" style="width: ${Math.min(percent, 100)}%; background-color: ${percent >= 100 ? '#10B981' : (percent >= 80 ? '#F59E0B' : '#EF4444')};"></div>
                            </div>
                            <div style="text-align: right; font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.35rem; font-weight: 600;">${percent.toFixed(1)}% ของเป้าหมาย</div>
                        </div>
                    `;
                }).join('')}
            </div>
            <div class="click-indicator">คลิกดูกราฟเจาะลึก <i class="fas fa-chevron-right"></i></div>
        </div>
    `;
};

const renderInventoryWidget = () => {
    const d = dashboardData.inventory;
    // Status warning for specific logic
    
    return `
        <div class="widget col-4" onclick="openModal('inventory')">
            <div class="widget-header">
                <span class="widget-title">คลัง & สินค้า Non-Move</span>
                <div class="widget-icon"><i class="fas fa-boxes"></i></div>
            </div>
            
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">มูลค่าสินค้า Non-Move (บาท)</div>
            <div class="widget-value warning">${formatCurrency(d.nonMovingValue)}</div>
            
            <div style="background: rgba(245, 158, 11, 0.05); padding: 1rem; border-radius: var(--radius-md); margin: 0.5rem 0 1rem 0; border: 1px solid rgba(245, 158, 11, 0.2);">
                <div style="font-size: 0.85rem; font-weight: 600; color: #B45309; margin-bottom: 0.25rem;"><i class="fas fa-exclamation-triangle"></i> พื้นที่สูญเปล่า (Wasted Space)</div>
                <div style="font-size: 1.1rem; font-weight: 700;">${formatNumber(d.nonMovingSpaceRequired)} ตร.ม.</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.25rem;">กินพื้นที่ ${d.spaceImpactRatio.toFixed(1)}% ของคลังทั้งหมด (${formatNumber(d.totalSpace)} ตร.ม.)</div>
            </div>

            <div class="comparisons">
                <div>YoY: ${renderTrendBadge(d.yoy, false)}</div>
                <div>MoM: ${renderTrendBadge(d.mom, false)}</div>
            </div>
            <div class="click-indicator">คลิกดูรายละเอียด <i class="fas fa-chevron-right"></i></div>
        </div>
    `;
};

const renderExpensesWidget = () => {
    const d = dashboardData.expenses;
    const isOverBudget = d.total > d.budget;
    
    return `
        <div class="widget col-4" onclick="openModal('expenses')">
            <div class="widget-header">
                <span class="widget-title">ค่าใช้จ่ายรวม (Expenses)</span>
                <div class="widget-icon"><i class="fas fa-file-invoice-dollar"></i></div>
            </div>
            
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">ค่าใช้จ่ายสะสม (Actual vs Budget)</div>
            <div class="widget-value ${isOverBudget ? 'negative' : 'positive'}">
                ${formatCurrency(d.total)}
            </div>
            <div style="font-size: 0.85rem; margin-bottom: 1rem;">
                <span style="color: var(--text-secondary);">งบประมาณ:</span> <strong>${formatCurrency(d.budget)}</strong>
            </div>

            <ul class="data-list" style="margin-bottom: 1rem;">
                <li class="data-item">
                    <span class="item-name">งบการตลาด</span>
                    <span class="item-value" style="color: var(--status-warning)">${formatCurrency(15000000)}</span>
                </li>
                <li class="data-item">
                    <span class="item-name">ต้นทุนขนส่ง</span>
                    <span class="item-value" style="color: var(--status-negative)">${formatCurrency(12000000)}</span>
                </li>
            </ul>

            <div class="comparisons">
                <div>YoY: ${renderTrendBadge(d.yoy, false)}</div>
                <div>MoM: ${renderTrendBadge(d.mom, false)}</div>
            </div>
            <div class="click-indicator">คลิกดูรายละเอียด <i class="fas fa-chevron-right"></i></div>
        </div>
    `;
};

const renderKeyAccountsWidget = () => {
    const d = dashboardData.keyAccounts;
    
    return `
        <div class="widget col-4" onclick="openModal('keyAccounts')">
            <div class="widget-header">
                <span class="widget-title">ลูกค้ารายใหญ่ (Key Accounts)</span>
                <div class="widget-icon"><i class="fas fa-handshake"></i></div>
            </div>
            
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">สัดส่วนรายได้จากรายใหญ่</div>
            <div class="widget-value positive">${d.topRevenueContribution}% <span style="font-size: 0.9rem; color:var(--text-secondary); font-weight: 400;">ของยอดขายรวม</span></div>
            
            <ul class="data-list" style="margin-bottom: 1rem;">
                ${d.details.slice(0, 3).map(c => `
                    <li class="data-item">
                        <span class="item-name">${c.name}</span>
                        <div style="text-align: right;">
                            <div class="item-value">${formatCurrency(c.revenue)}</div>
                            <div style="font-size: 0.75rem; color: ${c.growth >= 0 ? 'var(--status-positive)' : 'var(--status-negative)'}">${c.growth >= 0 ? '+' : ''}${c.growth}%</div>
                        </div>
                    </li>
                `).join('')}
            </ul>

            <div class="comparisons">
                <div>YoY: ${renderTrendBadge(d.yoy, true)}</div>
            </div>
            <div class="click-indicator">คลิกดูรายละเอียด <i class="fas fa-chevron-right"></i></div>
        </div>
    `;
};

const renderTopProductsWidget = () => {
    const d = dashboardData.topProducts;
    
    return `
        <div class="widget col-4" onclick="openModal('topProducts')">
            <div class="widget-header">
                <span class="widget-title">สินค้าขายดี (Top Sellers)</span>
                <div class="widget-icon"><i class="fas fa-star"></i></div>
            </div>
            
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">ความเติบโตยอดขายรวม YoY</div>
            <div class="widget-value positive">+${d.yoy}%</div>
            
            <ul class="data-list" style="margin-bottom: 1rem;">
                ${d.details.slice(0, 3).map((p, i) => `
                    <li class="data-item">
                        <div style="display:flex; align-items: center; gap: 0.5rem;">
                            <span style="font-weight: 700; color: #9CA3AF;">#${i+1}</span>
                            <span class="item-name">${p.name}</span>
                        </div>
                        <span class="item-value">${formatCurrency(p.revenue)}</span>
                    </li>
                `).join('')}
            </ul>

            <div class="comparisons">
                 <div>MoM: ${renderTrendBadge(d.mom, true)}</div>
            </div>
            <div class="click-indicator">คลิกดูรายละเอียด <i class="fas fa-chevron-right"></i></div>
        </div>
    `;
};

const renderFinancialsWidget = () => {
    const d = dashboardData.financials;
    return `
        <div class="widget col-12" onclick="openModal('financials')">
            <div class="widget-header">
                <span class="widget-title">กำไรก่อนดอกเบี้ยและภาษี (EBIT & EBT) + แนวโน้มพฤติกรรม YoY / MoM</span>
                <div class="widget-icon"><i class="fas fa-chart-area"></i></div>
            </div>
            
            <div style="display: flex; gap: 4rem; margin-bottom: 1.5rem; align-items: flex-end;">
                <div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">EBIT (กำไรก่อนหักดอกเบี้ยและภาษี)</div>
                    <div class="widget-value positive">${formatCurrency(d.ebit)}</div>
                </div>
                <div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">EBT (กำไรก่อนหักภาษี)</div>
                    <div class="widget-value positive">${formatCurrency(d.ebt)}</div>
                </div>
                <div style="margin-left: auto; display: flex; gap: 1rem;">
                    <div>YoY: ${renderTrendBadge(d.yoy, true)}</div>
                    <div>MoM: ${renderTrendBadge(d.mom, true)}</div>
                </div>
            </div>

            <div style="height: 350px; width: 100%; position: relative;">
                <canvas id="financialChart"></canvas>
            </div>
        </div>
    `;
};

let financialChartInstance = null;
const initCharts = () => {
    const ctx = document.getElementById('financialChart');
    if (!ctx) return;
    
    if (financialChartInstance) {
        financialChartInstance.destroy();
    }
    
    if (typeof Chart === 'undefined') {
        setTimeout(initCharts, 100);
        return;
    }
    
    const d = dashboardData.financials.chartData;
    financialChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: d.labels,
            datasets: [
                {
                    label: 'ยอดขาย (Revenue - ล้านบาท)',
                    data: d.revenueLine,
                    borderColor: '#9CA3AF',
                    borderDash: [5, 5],
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: 'EBIT (ล้านบาท)',
                    data: d.ebitLine,
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4,
                    yAxisID: 'y1'
                },
                {
                    label: 'EBT (ล้านบาท)',
                    data: d.ebtLine,
                    borderColor: '#F59E0B',
                    tension: 0.4,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: { display: true, text: 'ยอดขาย (Revenue)' },
                    grid: { color: '#F3F4F6' }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: { display: true, text: 'กำไร (EBIT/EBT)' },
                    grid: { drawOnChartArea: false }
                }
            }
        }
    });
};

// Initialize Dashboard
const initDashboard = () => {
    const grid = document.getElementById('dashboard-grid');
    grid.innerHTML = `
        ${renderGlobalYoYMOMStrip()}
        ${renderFinancialsWidget()}
        ${renderSalesWidget()}
        ${renderBranchesWidget()}
        ${renderInventoryWidget()}
        ${renderExpensesWidget()}
        ${renderKeyAccountsWidget()}
        ${renderTopProductsWidget()}
    `;
    setTimeout(initCharts, 0);
    
    // ตั้งค่าการทำงานของแถบเมนูด้านข้าง (Sidebar)
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // เปลี่ยนสถานะเมนูที่ถูกกดให้เป็น Active
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            const target = item.getAttribute('data-target');
            
            // กรองหรือโชว์ข้อมูลตามเมนูที่กด
            if (target === 'overview') {
                grid.innerHTML = `
                    ${renderGlobalYoYMOMStrip()}
                    ${renderFinancialsWidget()}
                    ${renderSalesWidget()}
                    ${renderBranchesWidget()}
                    ${renderInventoryWidget()}
                    ${renderExpensesWidget()}
                    ${renderKeyAccountsWidget()}
                    ${renderTopProductsWidget()}
                `;
                setTimeout(initCharts, 0);
            } else if (target === 'financials') {
                 grid.innerHTML = renderFinancialsWidget();
                 setTimeout(initCharts, 0);
            } else {
                let typeKey = target;
                if (target === 'customers') typeKey = 'keyAccounts';
                if (target === 'products') typeKey = 'topProducts';
                
                grid.innerHTML = `
                    <div class="col-12 widget" style="cursor: default; padding: 2.5rem; display: block; animation: fadeUp 0.4s ease forwards;">
                        <h2 style="margin-bottom: 2rem; color: var(--brand-dark); border-bottom: 2px solid var(--brand-red); padding-bottom: 0.5rem; display: inline-block;">
                            ${getTitleForModal(typeKey)}
                        </h2>
                        ${generateModalContent(typeKey)}
                    </div>
                `;
                setTimeout(() => {
                    initModalChart(typeKey);
                }, 50);
            }
        });
    });
};

// Modal Logic
const modalOverlay = document.getElementById('deep-dive-modal');
const modalTitle = document.getElementById('modal-title');
const modalContent = document.getElementById('modal-content');
const closeModalBtn = document.getElementById('close-modal');

const generateModalContent = (type) => {
    if (type === 'sales') {
        const d = dashboardData.sales;
        return `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
                <div style="padding: 1rem; background: #F9FAFB; border-radius: var(--radius-md);">
                    <div style="color: var(--text-secondary); font-size: 0.85rem;">ยอดขายเฉลี่ยต่อเดือน</div>
                    <div style="font-size: 1.5rem; font-weight: 700;">${formatCurrency(d.actual / 12)}</div>
                </div>
                <div style="padding: 1rem; background: #F9FAFB; border-radius: var(--radius-md);">
                    <div style="color: var(--text-secondary); font-size: 0.85rem;">อัตรากำไรโดยประมาณ (Gross Margin)</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--status-positive);">32.4%</div>
                </div>
            </div>
            <h3>รายละเอียดรายไตรมาส (Quarterly Breakdown)</h3>
            <div style="height: 300px; width: 100%; position: relative; margin: 1.5rem 0;">
                <canvas id="modalChart"></canvas>
            </div>
            <table class="data-table">
                <thead><tr><th>ไตรมาส</th><th>เป้าหมาย</th><th>ทำได้จริง</th><th>เปอร์เซ็นต์</th></tr></thead>
                <tbody>
                    ${d.details.map(q => `
                        <tr>
                            <td><strong>${q.period}</strong></td>
                            <td>${formatCurrency(q.target)}</td>
                            <td>${formatCurrency(q.actual)}</td>
                            <td style="color: ${q.actual >= q.target ? 'var(--status-positive)' : 'var(--status-warning)'}">${((q.actual/q.target)*100).toFixed(1)}%</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <h3 style="margin-top: 2.5rem;">สัดส่วนยอดขาย: ออฟไลน์ vs ออนไลน์ (Offline vs Online)</h3>
            <table class="data-table">
                <thead><tr><th>ช่องทางการจัดจำหน่าย</th><th>ยอดขายสุทธิ (บาท)</th><th>สัดส่วน (%)</th></tr></thead>
                <tbody>
                    ${d.offlineOnline.map(o => `
                        <tr>
                            <td><strong>${o.channel}</strong></td>
                            <td style="color: var(--status-positive); font-weight: 600;">${formatCurrency(o.revenue)}</td>
                            <td>
                                <div style="display: flex; align-items: center; gap: 1rem;">
                                    <div style="flex-grow: 1; height: 8px; background: #E5E7EB; border-radius: 4px; overflow: hidden; width: 100px;">
                                        <div style="width: ${o.percentage}%; height: 100%; background-color: var(--brand-red);"></div>
                                    </div>
                                    <span style="font-weight: 600; min-width: 40px;">${o.percentage}%</span>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }
    
    if (type === 'inventory') {
        const d = dashboardData.inventory;
        return `
            <div style="background: rgba(239, 68, 68, 0.05); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--status-negative); margin-bottom: 2rem;">
                <h3 style="color: var(--status-negative); margin-bottom: 0.5rem;"><i class="fas fa-exclamation-circle"></i> ปัญหาพื้นที่คลังสินค้า (Space Constraint)</h3>
                <p>สินค้ากลุ่ม Non-Move (ไม่เคลื่อนไหวเกิน 6 เดือน) กำลังใช้พื้นที่คลังกว่า <strong>${d.spaceImpactRatio.toFixed(1)}%</strong> แนะนำให้จัดโปรโมชั่น Clearance Sale หรือนำไปบริจาคเพื่อลดต้นทุนการเก็บรักษา</p>
            </div>
            <div style="height: 250px; width: 100%; position: relative; margin: 1.5rem 0;">
                <canvas id="modalChart"></canvas>
            </div>
            <h3>รายการสินค้า Non-Move สูงสุด (Top Non-Moving Items)</h3>
            <table class="data-table">
                <thead><tr><th>หมวดหมู่สินค้า</th><th>มูลค่าคงคลัง</th><th>พื้นที่ที่สูญเสีย (ตร.ม.)</th></tr></thead>
                <tbody>
                    ${d.details.map(i => `
                        <tr>
                            <td><strong>${i.category}</strong></td>
                            <td style="color: var(--status-negative); font-weight: 600;">${formatCurrency(i.value)}</td>
                            <td>${formatNumber(i.space)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    if (type === 'expenses') {
        const d = dashboardData.expenses;
        return `
            <div style="height: 300px; width: 100%; position: relative; margin: 1.5rem 0;">
                <canvas id="modalChart"></canvas>
            </div>
            <h3>รายละเอียดกระแสเงินสดออก (Cash Outflow Details)</h3>
            <table class="data-table">
                <thead><tr><th>รายการ</th><th>จำนวนเงิน</th><th>สถานะ</th></tr></thead>
                <tbody>
                    ${d.details.map(i => `
                        <tr>
                            <td><strong>${i.category}</strong></td>
                            <td>${formatCurrency(i.amount)}</td>
                            <td><span style="color: ${getStatusColor(i.status)}; font-weight: 600; text-transform: uppercase; font-size: 0.75rem;"><i class="fas fa-circle"></i> ${i.status}</span></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    if (type === 'keyAccounts') {
        const d = dashboardData.keyAccounts;
        return `
            <div style="height: 300px; width: 100%; position: relative; margin: 1.5rem 0;">
                <canvas id="modalChart"></canvas>
            </div>
            <h3>ลูกค้ารายใหญ่ทั้งหมด (All Key Accounts)</h3>
            <table class="data-table">
                <thead><tr><th>ชื่อลูกค้า (B2B)</th><th>ยอดสั่งซื้อ (YTD)</th><th>การเติบโต (YoY)</th></tr></thead>
                <tbody>
                    ${d.details.map(i => `
                        <tr>
                            <td><strong>${i.name}</strong></td>
                            <td>${formatCurrency(i.revenue)}</td>
                            <td style="color: ${i.growth >= 0 ? 'var(--status-positive)' : 'var(--status-negative)'}; font-weight: 600;">${i.growth >= 0 ? '+' : ''}${i.growth}%</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    if (type === 'topProducts') {
        const d = dashboardData.topProducts;
        return `
            <div style="padding: 1.5rem; background: var(--brand-dark); color: var(--white); border-radius: var(--radius-md); margin-bottom: 2rem; display: flex; align-items: center; justify-content: space-between;">
                <div>
                    <h3 style="color: var(--brand-red); margin-bottom: 0.25rem;">สินค้าดาวรุ่งใหม่ (Rising Star)</h3>
                    <p style="font-size: 0.9rem; color: #D1D5DB;">โดรนเพื่อการเกษตร SEGUMO มียอดขายเติบโตแบบก้าวกระโดด</p>
                </div>
                <i class="fas fa-plane" style="font-size: 2.5rem; color: var(--brand-red);"></i>
            </div>
            <div style="height: 300px; width: 100%; position: relative; margin: 1.5rem 0;">
                <canvas id="modalChart"></canvas>
            </div>
            <h3>10 อันดับสินค้าทำเงินสูงสุด (Top 10 Revenue Generators)</h3>
            <table class="data-table">
                <thead><tr><th>สินค้า (SKU)</th><th>จำนวนหน่วยที่ขายได้</th><th>รายได้รวม (บาท)</th></tr></thead>
                <tbody>
                    ${d.details.map(i => `
                        <tr>
                            <td><strong>${i.name}</strong></td>
                            <td>${formatNumber(i.units)} ชิ้น</td>
                            <td style="color: var(--status-positive); font-weight: 600;">${formatCurrency(i.revenue)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    if (type === 'branches') {
        const d = dashboardData.branches;
        return `
            <div style="height: 350px; width: 100%; position: relative; margin: 1.5rem 0;">
                <canvas id="modalChart"></canvas>
            </div>
            <h3 style="margin-top: 2rem;">รายละเอียดรายได้แยกตามสาขา (Branch Details)</h3>
            <table class="data-table">
                <thead><tr><th>ชื่อสาขา</th><th>รายได้สะสม (บาท)</th><th>เป้าหมาย (บาท)</th><th>คิดเป็น %</th><th>เติบโต (YoY)</th></tr></thead>
                <tbody>
                    ${d.map(b => {
                        const percent = (b.revenue / b.target) * 100;
                        return `
                        <tr>
                            <td><strong>${b.name}</strong></td>
                            <td style="color: var(--status-positive); font-weight: 600;">${formatCurrency(b.revenue)}</td>
                            <td>${formatCurrency(b.target)}</td>
                            <td>
                                <div style="display: flex; align-items: center; gap: 1rem;">
                                    <div style="flex-grow: 1; height: 8px; background: #E5E7EB; border-radius: 4px; overflow: hidden; width: 60px;">
                                        <div style="width: ${Math.min(percent, 100)}%; height: 100%; background-color: ${percent >= 100 ? '#10B981' : (percent >= 80 ? '#F59E0B' : '#EF4444')};"></div>
                                    </div>
                                    <span style="font-weight: 600; min-width: 45px; color: ${percent >= 100 ? '#10B981' : (percent >= 80 ? '#F59E0B' : '#EF4444')}">${percent.toFixed(1)}%</span>
                                </div>
                            </td>
                            <td><span style="color: ${b.yoy >= 0 ? '#10B981' : '#EF4444'}; font-weight: 600;">${b.yoy >= 0 ? '+' : ''}${b.yoy}%</span></td>
                        </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
    }

    if (type === 'competitors') {
        const d = dashboardData.competitors;
        return `
            <div style="height: 350px; width: 100%; position: relative; margin: 1.5rem 0;">
                <canvas id="modalChart"></canvas>
            </div>
            <h3 style="margin-top: 2rem;">เปรียบเทียบผลประกอบการตลาดเครื่องมือช่าง (Market Overview)</h3>
            <table class="data-table">
                <thead><tr><th>แบรนด์ (Brand)</th><th>รายได้ประมาณการ (บาท)</th><th>ส่วนแบ่งตลาด (Market Share)</th><th>การเติบโต (YoY)</th></tr></thead>
                <tbody>
                    ${d.map(c => {
                        const isEurox = c.name.includes('Eurox');
                        return `
                        <tr style="${isEurox ? 'background: rgba(229, 57, 53, 0.05); font-weight: 700;' : ''}">
                            <td style="${isEurox ? 'color: var(--brand-red);' : ''}">${isEurox ? '<i class="fas fa-star" style="color: var(--brand-red); margin-right: 0.5rem;"></i>' : ''}${c.name}</td>
                            <td style="${isEurox ? 'color: var(--status-positive); font-weight: 700;' : ''}">${formatCurrency(c.revenue)}</td>
                            <td>
                                <div style="display: flex; align-items: center; gap: 1rem;">
                                    <div style="flex-grow: 1; height: 8px; background: #E5E7EB; border-radius: 4px; overflow: hidden; width: 60px;">
                                        <div style="width: ${c.marketShare}%; height: 100%; background-color: ${isEurox ? 'var(--brand-red)' : '#9CA3AF'};"></div>
                                    </div>
                                    <span style="font-weight: 600; min-width: 35px; color: ${isEurox ? 'var(--brand-red)' : 'var(--text-primary)'}">${c.marketShare}%</span>
                                </div>
                            </td>
                            <td><span style="color: ${c.yoy >= 0 ? '#10B981' : '#EF4444'}; font-weight: 600;">${c.yoy >= 0 ? '+' : ''}${c.yoy}%</span></td>
                        </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
    }

    if (type === 'financials') {
        return `
            <div style="padding: 1.5rem; background: var(--brand-dark); color: var(--white); border-radius: var(--radius-md); margin-bottom: 2rem;">
                <h3 style="color: var(--brand-red); margin-bottom: 0.5rem;">ผลการดำเนินงาน (Financial Analysis)</h3>
                <p>ตัวชี้วัด EBIT แสดงถึงกำไรจากการดำเนินงานจริงก่อนหักดอกเบี้ยและภาษี ส่วน EBT คือตัวเลขก่อนหักภาษีเงินได้นิติบุคคล</p>
                <p style="margin-top: 0.5rem; font-weight: 600; color: #10B981;">จากการเทียบ YoY บริษัทยังคงมีแนวโน้มการเติบโตบวกอยู่ที่ +15.2% สะท้อนถึงการลดต้นทุนและเพิ่มประสิทธิภาพ (Operational Efficiency)</p>
            </div>
            <p>เพื่อเจาะลึกเพิ่มเติมให้ดาวน์โหลด Report จากโปรแกรมบัญชีเพื่อเปรียบเทียบในลักษณะ P&L Statement (งบกำไรขาดทุน)</p>
        `;
    }

    return '<p>ไม่มีข้อมูลเพิ่มเติม</p>';
};

const getTitleForModal = (type) => {
    const titles = {
        'sales': 'เจาะลึก: ยอดขายรวาม และ เปอร์เซ็นต์เป้าหมาย',
        'inventory': 'เจาะลึก: คลังสินค้า และ ปัญหาสินค้า Non-Move',
        'expenses': 'เจาะลึก: ค่าใช้จ่ายส่วนต่างๆ',
        'keyAccounts': 'เจาะลึก: พฤติกรรมลูกค้ารายใหญ่',
        'topProducts': 'เจาะลึก: สินค้าทำเงิน (Top Performers)',
        'branches': 'เจาะลึก: ผลประกอบการแบบรายสาขา (Branches Profile)',
        'competitors': 'เจาะลึก: วิเคราะห์คู่แข่งในตลาด (Competitor Analysis)',
        'financials': 'เจาะลึก: กำไรและการดำเนินงาน (EBIT/EBT)'
    };
    return titles[type] || 'ข้อมูลเชิงลึก';
};

let modalChartInstance = null;

const initModalChart = (type) => {
    const ctx = document.getElementById('modalChart');
    if (!ctx) return;
    
    if (modalChartInstance) {
        modalChartInstance.destroy();
    }
    
    const d = dashboardData[type];
    if (!d) return;

    if (type === 'sales') {
        modalChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.details.map(q => q.period),
                datasets: [
                    {
                        label: 'เป้าหมาย (Target)',
                        data: d.details.map(q => q.target),
                        backgroundColor: '#9CA3AF'
                    },
                    {
                        label: 'ทำได้จริง (Actual)',
                        data: d.details.map(q => q.actual),
                        backgroundColor: '#E53935'
                    }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    } else if (type === 'inventory') {
        modalChartInstance = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['พื้นที่ใช้งานปกติ', 'พื้นที่สูญเปล่า Non-Move'],
                datasets: [{
                    data: [d.totalSpace - d.nonMovingSpaceRequired, d.nonMovingSpaceRequired],
                    backgroundColor: ['#10B981', '#EF4444']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    } else if (type === 'expenses') {
        modalChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: d.details.map(e => e.category),
                datasets: [{
                    data: d.details.map(e => e.amount),
                    backgroundColor: ['#F59E0B', '#EF4444', '#10B981', '#6B7280']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    } else if (type === 'keyAccounts') {
        modalChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.details.map(c => c.name),
                datasets: [{
                    label: 'ยอดสั่งซื้อสะสม (บาท)',
                    data: d.details.map(c => c.revenue),
                    backgroundColor: '#10B981'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y' }
        });
    } else if (type === 'topProducts') {
        modalChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.details.map(p => p.name),
                datasets: [{
                    label: 'รายได้รวม (บาท)',
                    data: d.details.map(p => p.revenue),
                    backgroundColor: '#E53935'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    } else if (type === 'branches') {
        modalChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.map(b => b.name),
                datasets: [
                    {
                        label: 'ทำได้จริง (Actual)',
                        data: d.map(b => b.revenue),
                        backgroundColor: '#10B981'
                    },
                    {
                        label: 'เป้าหมาย (Target)',
                        data: d.map(b => b.target),
                        backgroundColor: '#9CA3AF'
                    }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    } else if (type === 'competitors') {
        modalChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.map(c => c.name),
                datasets: [{
                    label: 'รายได้ประมาณการ (บาท)',
                    data: d.map(c => c.revenue),
                    backgroundColor: d.map(c => c.name.includes('Eurox') ? '#E53935' : '#9CA3AF')
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y' }
        });
    }
};

window.openModal = (type) => {
    modalTitle.innerText = getTitleForModal(type);
    modalContent.innerHTML = generateModalContent(type);
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        initModalChart(type);
    }, 150);
};

closeModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Login Logic
window.openLogin = () => {
    document.getElementById('login-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeLogin = () => {
    document.getElementById('login-overlay').classList.remove('active');
    document.body.style.overflow = '';
};

const loginOverlay = document.getElementById('login-overlay');
if (loginOverlay) {
    loginOverlay.addEventListener('click', (e) => {
        if (e.target === loginOverlay) {
            closeLogin();
        }
    });
}

// Run Init
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}
