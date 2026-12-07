/*:
 * @target MZ
 * @plugindesc disables the fourth command button
 * @help my quick fix for the creditsb utton snmth
 */
(() => {
  const _make = Window_TitleCommand.prototype.makeCommandList;
  Window_TitleCommand.prototype.makeCommandList = function() {
    _make.call(this);
    this._list = this._list.filter(cmd => !["credits","creditsPage","shutdown"].includes(cmd.symbol));
  };
})();