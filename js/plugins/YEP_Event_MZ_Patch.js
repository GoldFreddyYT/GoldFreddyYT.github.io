/*:
 * @target MZ
 * @plugindesc YEP_EventChasePlayer MZ compatibility patch
 * @author Arthran
 * @help Free to use and/or modify for any project, no credit required.
 */

Game_Event.prototype.requestBalloon = function(balloonId) {
    $gameTemp.requestBalloon(this, balloonId);
};