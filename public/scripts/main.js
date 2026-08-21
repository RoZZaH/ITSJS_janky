const salesTaxRate = 0.075;
// var string - Global Scope as declared without var keyword
incMsg = "This site is under construction and will be fully functional soon.";

// Product Object
function product(item, size, price) {
    this.item = item;
    this.size = size;
    this.price = price;
}