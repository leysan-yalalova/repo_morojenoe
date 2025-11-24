var form = document.querySelector(".chat-form");
var input = form.querySelector(".chat-form-input");
var insert = document.querySelector(".chat-content");
var allInsert = insert.children;
var template = document.querySelector("#message-template").content;
var templateImportant = template.querySelector(".chat-message");

var deleteMessage = function (all) {
  var chatDelete = all.querySelector(".chat-message-button");
  chatDelete.addEventListener("click", function () {
    all.remove();
  });
};

for (var i = 0; i < allInsert.length; i++) {
  deleteMessage(allInsert[i]);
}

form.addEventListener("submit", function (evt) {
  evt.preventDefault();
  var cloneTemplate = templateImportant.cloneNode(true);
  var cloneP = cloneTemplate.querySelector("p");
  cloneP.textContent = input.value;
  insert.appendChild(cloneTemplate);
  input.value = "";
});
