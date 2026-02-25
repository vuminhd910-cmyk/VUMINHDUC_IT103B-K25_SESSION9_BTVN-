
let names = ["iPhone 17", "Samsung S24", "Ốp lưng", "Chuột Logitech", "Bàn phím cơ"]; 
let prices = [1200, 900, 50, 150, 600];
let stocks = [10, 5, 0, 20, 0];

let running = true;

while (running) {
    let menu = `--- HỆ THỐNG QUẢN LÝ KHO ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Tính tổng giá trị vốn hóa
4. Chiến dịch giảm giá 10%
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát
Chọn chức năng (1-7):`;

    let choice = prompt(menu);

    switch (choice) {
        case "1":
           
            let highEnd = names.filter((_, index) => prices[index] > 500);
            alert("Sản phẩm cao cấp: " + (highEnd.length > 0 ? highEnd.join(", ") : "Không có"));
            break;

        case "2":
            let hasOutOfStock = stocks.some(stock => stock === 0);
            let allAbove100 = prices.every(price => price > 100);

            alert(`- Có sản phẩm hết hàng: ${hasOutOfStock ? "CÓ" : "KHÔNG"}
               Tất cả giá trên 100: ${allAbove100 ? "ĐÚNG" : "SAI"}`);
            break;

        case "3":
            let totalValue = stocks.reduce((total, stock, index) => {
                return total + (stock * prices[index]);
            }, 0);
            alert(`Tổng giá trị vốn hóa kho hàng: ${totalValue.toLocaleString()} USD`);
            break;

        case "4":
            prices = prices.map(price => price * 0.9);
            alert("Đã áp dụng giảm giá 10% cho toàn bộ sản phẩm!");
            break;

        case "5":
            let keyword = prompt("Nhập từ khóa tìm kiếm:").toLowerCase();
            let results = names
                .map((name, i) => ({ name, price: prices[i], stock: stocks[i] })) // Gộp tạm để lọc
                .filter(item => item.name.toLowerCase().includes(keyword));
            
            let output = results.length > 0 
                ? results.map(item => `${item.name} - Giá: ${item.price.toFixed(1)} - Kho: ${item.stock}`).join("\n")
                : "Không tìm thấy sản phẩm nào.";
            alert("Kết quả tìm kiếm:\n" + output);
            break;

        case "6":
            let reports = names.map((name, index) => {
                let status = stocks[index] > 0 ? "Còn hàng" : "Hết hàng";
                return `${name}: ${status}`;
            });
            alert("Báo cáo tồn kho:\n" + reports.join("\n"));
            break;

        case "7":
            alert("Cảm ơn bạn đã sử dụng hệ thống!");
            running = false;
            break;

        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
    }
}  