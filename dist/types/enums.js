var Priority;
(function (Priority) {
    Priority[Priority["Low"] = 0] = "Low";
    Priority[Priority["Medium"] = 1] = "Medium";
    Priority[Priority["High"] = 2] = "High";
})(Priority || (Priority = {}));
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["Pending"] = "PENDING";
    OrderStatus["Shipped"] = "SHIPPED";
    OrderStatus["Delivered"] = "DELIVERED";
})(OrderStatus || (OrderStatus = {}));
const HttpCode = {
    OK: 200,
    Created: 201,
    BadRequest: 400,
    NotFound: 404,
};
function handleHttp(code) {
    return code < 400 ? `Success (${code})` : `Error (${code})`;
}
const LANGUAGES = ["TypeScript", "Python", "Go", "Rust"];
function pickLanguage(lang) {
    console.log("Language:", lang);
}
console.log("Priority:", Priority.High, Priority[2]);
console.log("Order:", OrderStatus.Shipped);
console.log(handleHttp(HttpCode.OK));
pickLanguage("TypeScript");
export {};
//# sourceMappingURL=enums.js.map