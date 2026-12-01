// What a balance query's POST sends, for a vendor that reads its
// parameters from a JSON body and not the URL (provider.BalanceBody).
// app.js imports this when the editor draws a custom provider's balance
// fields.
window.balanceBodyField = function (slot, draft) {
  const box = el("textarea", "bal-body");
  box.rows = 2;
  box.placeholder = '{"api_key":"{key}"}';
  box.value = draft.balanceBody || "";
  box.oninput = () => { draft.balanceBody = box.value; };
  slot.append(...field(t("Balance body"), box, t("Sent with the POST, for a vendor that reads what it asks from a JSON body; {key} in it is each key's own")));
};
