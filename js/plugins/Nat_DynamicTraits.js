/*:en-us
 * @target MZ
 * @plugindesc v1.2 Dynamic Traits
 * @author Nat
 * @url https://sleepy-kitten-games.itch.io/dynamic-traits-rmmz
 * 
 * @command ModifyTrait
 * @text Modify Trait
 * @desc Modify a trait. See plugin help file for more information.
 * 
 * @arg classID
 * @text Class
 * @desc Which class' trait do you want to modify?
 * @type class
 * @default 1
 * 
 * @arg traitID
 * @text Trait Index
 * @desc Which trait index do you want to modify? Min 0, Max 9999
 * @type number
 * @default 0
 * @min 0
 * @max 9999
 * 
 * @arg code
 * @text Code
 * @desc Which trait code do you want to modify?
 * @type select
 * @default Element Rate
 * 
 * @option Element Rate
 * @value 11
 * @option Debuff Rate
 * @value 12
 * @option State Rate
 * @value 13
 * @option State Resist
 * @value 14
 * @option Parameter
 * @value 21
 * @option X-Parameter
 * @value 22
 * @option S-Parameter
 * @value 23
 * @option Attack Element
 * @value 31
 * @option Attack State
 * @value 32
 * @option Attack Speed
 * @value 33
 * @option Attack Times+
 * @value 34
 * @option Attack Skill
 * @value 35
 * @option Add Skill Type
 * @value 41
 * @option Seal Skill Type
 * @value 42
 * @option Add Skill
 * @value 43
 * @option Seal Skill
 * @value 44
 * @option Equip Weapon
 * @value 51
 * @option Equip Armor
 * @value 52
 * @option Lock Equip
 * @value 53
 * @option Seal Equip
 * @value 54
 * @option Slot Type
 * @value 55
 * @option Action Times+
 * @value 61
 * @option Special Flag
 * @value 62
 * @option Collapse Effect
 * @value 63
 * @option Party Ability
 * @value 64
 * 
 * @arg dataID
 * @text Data ID
 * @desc For traits in which a dropdown appears, this is the selection you make.
 * @type number
 * @default 1
 * 
 * @arg modifType
 * @text Modifier Type
 * @desc How do you want to modify the trait?
 * @type select
 * @default Overwrite
 * 
 * @option Overwrite
 * @option Add
 * @option Subtract
 * 
 * @arg value
 * @text Value
 * @desc For traits in which numbers are inputted, this is the number you input.
 * @type number
 * @default 1.00
 * @decimals 2
 * 
 * @help
 * ----------------------------------------------------------------------------
 * Nat_DynamicTraits
 * By default, RPG Maker MZ doesn't allow for dynamic changes to traits during
 * gameplay, with the exception of the typical parameters.
 * However, with this plugin, that is now a possibility for all traits!
 * 
 * ----------------------------------------------------------------------------
 * TERMS OF USE
 * This plugin is free to use, for both commercial and non-commercial
 * projects.
 * Credit as Nat
 * This plugin may be edited/modified, but don't claim it as your own work.
 * If you edit/modify this plugin and distribute that edit, you must still
 * credit the original creator as Nat.
 * 
 * ----------------------------------------------------------------------------
 * NOTES
 * 1: This plugin cannot create traits that didn't already exist in the
 * database. It can only modify existing traits - activating them, deactivating
 * them, and changing their values.
 * 2: If you wish to achieve the effect of creating a trait during gameplay,
 * you can create the trait in the database and then make use of the Modify
 * Trait plugin command.
 * 3: Additionally, due to the way RPG Maker MZ's code works, traits can only
 * be modified if they are set up in the Classes tab, rather than the Actors
 * tab.
 * 4: Because Actor traits can't be modified, only Class traits, all Actors
 * with the modified Class will have the modification applied.
 * 5: Full disclosure - this is the first plugin that I've written and 
 * finished. If there are bugs, they can be reported on the itch.io page, or 
 * a message can be sent to nat0327 on Discord.
 * 
 * ----------------------------------------------------------------------------
 * HOW TO USE
 * 
 * Modify Trait
 *      Class - The class whose trait you want to modify.
 *      Trait - The trait that you want to modify, from the class's list of 
 *          already assigned traits. This starts from 0, so Trait ID 0 would be 
 *          the first trait in the list, Trait ID 1 would be the second, and so 
 *          on. (The plugin cannot modify a trait which is not already on that 
 *          list. If you wish to modify a 'new' trait, enter it initially with 
 *          a value of e.g. zero or 100% depending on what the neutral figure 
 *          is. An example of a new trait might be 5% Magic Reflect which the 
 *          actor did not have before.)
 *      Code - This is the number that determines what type of trait is
 *          being modified. Unless you're very familiar with the source
 *          code of RMMZ, I recommend that you just use the dropdown.
 *      Data ID - Some of the traits prompt you to select from a dropdown 
 *          menu. If this is one such trait, the Data ID is the index for that 
 *          dropdown. This starts from 0, so Data ID 0 would be the first item 
 *          in the dropdown, Data ID 1 would be the second, and so on. For 
 *          example, Evasion Rate would be Data ID 1, Magic Reflect ID 5, and 
 *          so on.
 *      Modifier Type - Overwrite, Add, or Subtract. Overwrite will replace
 *          the existing value of the trait, Add will add to its existing
 *          value, and subtract will subtract from it. Add and Subtract
 *          will only work for traits which involve number inputs.
 *      Value - Some of the traits prompt you to input a numerical value. If 
 *          this is one such trait, the Value is the number you enter in that 
 *          box (i.e. the number will be the new value, not the difference 
 *          between the old value and the new). For percentages, this is a 
 *          decimal value, but for everything else this is a whole number.
 * 
 * Example 1:
 *      Class - 10
 *      Trait - 5
 *      Code - 53
 *      Data ID - 0
 *      Modifier Type - Overwrite
 *      Value - 0
 * This would turn off the sixth trait (in this case, Lock Equip) for the 
 * tenth class.
 * 
 * Example 2:
 *      Class - 5
 *      Trait - 2
 *      Code - 31
 *      Data ID - 6
 *      Modifier Type - Overwrite
 *      Value - 1
 * This would turn on the third trait (in this case, Attack Element) for the
 * fifth class, and set the Attack Element to the seventh element.
 * 
 * Example 3:
 *      Class - 4
 *      Trait - 5
 *      Code - 33
 *      Data ID - 0
 *      Modifier Type - Overwrite
 *      Value - 5
 * This would turn on the sixth trait (in this case, Attack Speed) for the
 * fourth class, and set the Attack Speed to 5.
 * 
 * Example 4:
 *      Class - 6
 *      Trait - 3
 *      Code - 22
 *      Data ID - 2
 *      Modifier Type - Add
 *      Value - 0.04
 * This would add 4% to the 6th class's Critical Rate.
*/

"use strict";
var modifType;
const pluginName = "Nat_DynamicTraits";
PluginManager.registerCommand(pluginName, "ModifyTrait", args => {
    // Getting the arguments from the plugin command
    let modifClassID = Number(args.classID);
    let modifTraitID = Number(args.traitID);
    let modifTraitCode = Number(args.code);
    let modifTraitDataID = Number(args.dataID);
    let modifTraitValue = Number(args.value);
    modifType = args.modifType;
    ModifyTraitValues(modifClassID, modifTraitID, modifTraitCode, modifTraitDataID,modifTraitValue);
});

function ModifyTraitValues(classId, traitId, traitCode, traitDataId,traitValue) {
    switch (traitCode) {
        case 11:
            // Element Rate (Trait value is a decimal, so the value doesn't have to be modified)
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 12:
            // Debuff Rate (Trait value is a decimal, so the value doesn't have to be modified)
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 13:
            // State Rate (Trait value is a decimal, so the value doesn't have to be modified)
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 14:
            // State Resist (Trait value isn't a decimal, so the value has to be turned into a whole number)
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 21:
            // Parameter (Trait value is a decimal, so the value doesn't have to be modified)
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 22:
            // Ex-Parameter (Trait value is a decimal, so the value doesn't have to be modified)
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 23:
            // Sp-Parameter (Trait value is a decimal, so the value doesn't have to be modified)
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 31:
            // Attack Element (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 32:
            // Attack State (Trait value is a decimal, so the value doesn't have to be modified)
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 33:
            // Attack Speed (Trait value isn't a decimal, so the value has to be turned into a whole number)
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 34:
            // Attack Times (Trait value isn't a decimal, so the value has to be turned into a whole number)
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 35:
            // Attack Skill (Trait value isn't a decimal, so the value has to be turned into a whole number)
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 41:
            // Add Skill Type (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 42:
            // Seal Skill Type (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 43:
            // Add Skill (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 44:
            // Seal Skill (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 51:
            // Equip Weapon Type (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 52:
            // Equip Armor Type (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 53:
            // Lock Equip Slot (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 54:
            // Seal Equip Slot (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 55:
            // Slot Type (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 61:
            // Action Times+ (Trait value is a decimal, so the value doesn't have to be modified)
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 62:
            // Special Flag (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 63:
            // Collapse Effect (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        case 64:
            // Party Ability (Trait value is used for validation, so the value has to be turned into a whole number)
            modifType = "Overwrite";
            var temp = traitValue.toString();
            temp.slice(-0,-3);
            traitValue = temp;
            ChangeValues(classId, traitId, traitDataId, traitValue);
            break;
        default:
            console.log("Something went wrong");
    }
}

function ChangeValues(a, b, c, d) {
    // console.log("Class ID: " + a + " Trait ID: " + b + " Data ID: " + c + " Modifier Type: " + modifType +" Value: " + d);
    $dataClasses[a].traits[b].dataId = c;
    if (modifType == "Overwrite") { 
        $dataClasses[a].traits[b].value = d;
    }
    else if (modifType == "Add") {
        $dataClasses[a].traits[b].value += d;
    }
    else {
        $dataClasses[a].traits[b].value -= d;
    }
    // Refreshing the status menu
    // $gamePlayer.reserveTransfer($gameMap._mapId, $gamePlayer.x, $gamePlayer.y, $gamePlayer.direction(), 2);
    // Scene_Status.prototype.refreshActor();
    // console.log("Class: " + $dataClasses[a] + " Trait: " + $dataClasses[a].traits[b] + " Data ID: " + $dataClasses[a].traits[b].dataId + " Value: " + $dataClasses[a].traits[b].value);
}
