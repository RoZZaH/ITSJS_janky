const salesTaxRate = 0.075;
// var string - Global Scope as declared without var keyword
incMsg = "This site is under construction and will be fully functional soon.";

// Product Object
function product(item, description, price, imgsrc) { //note addition of imgsrc prop for onmouseover (item, size, price)
    this.item = item;
    //this.size = size;
    this.description = description;
    this.price = price;
    // onmouseover event
    this.imgsrc = imgsrc;
}