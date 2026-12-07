/*:
 * @plugindesc Adds post-battle cooldown to YEP_EventChasePlayer events.
 * @author You
 *
 * @param CooldownFrames
 * @text Cooldown (frames)
 * @desc Frames the enemy ignores the player after a battle. 60 = 1 sec.
 * @default 180
 */

(() => {
  const params = PluginManager.parameters('YEP_EventChasePlayer_CooldownPatch');
  const COOLDOWN_FRAMES = Number(params['CooldownFrames'] || 180);

  // --- Extend clearChaseSettings to also init our new fields ---
  const _clearChaseSettings = Game_Event.prototype.clearChaseSettings;
  Game_Event.prototype.clearChaseSettings = function() {
    _clearChaseSettings.call(this);
    this._encounterCooldown = 0;
    this._savedChaseRange = 0;  // we'll store the real range here during cooldown
  };

  // --- Tick the cooldown and restore chase range when it expires ---
  const _update = Game_Event.prototype.update;
  Game_Event.prototype.update = function() {
    _update.call(this);
    if (this._encounterCooldown > 0) {
      this._encounterCooldown--;
      // Make sure chasing is suppressed the whole time
      this._chaseRange = 0;
      this._chasePlayer = false;
      // When it just hit zero, restore the range
      if (this._encounterCooldown === 0) {
        this._chaseRange = this._savedChaseRange;
      }
    }
  };

  // --- Call this from your event after Battle Processing ---
  // Example script call: $gameMap.event(this._eventId).startEncounterCooldown()
  Game_Event.prototype.startEncounterCooldown = function() {
    this._savedChaseRange = this._chaseRange > 0
      ? this._chaseRange
      : this._savedChaseRange; // don't overwrite if already in cooldown
    this._chaseRange = 0;
    this._chasePlayer = false;
    this._encounterCooldown = COOLDOWN_FRAMES;
  };

  Game_Event.prototype.isEncounterCooldownActive = function() {
    return this._encounterCooldown > 0;
  };

})();