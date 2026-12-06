# Shared field controls

Sources checked 2026-12-04: https://rejuvenation.wiki.gg/wiki/Rocky_Field and https://rejuvenation.wiki.gg/wiki/New_World

Select each side's active Shelter type to halve incoming damage of that primary move type. Inactive is the default. This records the already-active protection and does not simulate using Shelter, its Defense boosts, duration, or choosing its type. Select the type corresponding to the actual field or overlay when Shelter activated; New World uses Dark rather than its random Mimicry type. The selected type persists when cloning field state and works independently of later field changes. Field-added secondary types alone do not activate the reduction.

The Rocky Substitute checkbox records an existing Substitute for Rocky Field's Bulletproof effect. It blocks bullet moves on Rocky Field even without positive Defense stages. Hotshot bypasses the field-granted protection. This does not model Substitute HP or damage interception on other fields.

## Remaining transition limitation

There is no universal transition-state control. Several existing move lists apply a 1.3 power modifier unconditionally, including field-changing attacks on Short-Circuit and Murkwater. Other 1.3 modifiers are intrinsic boosts (such as Electric moves on Murkwater) and must stay independent. A universal toggle would double-count those lists unless they are individually audited. Field changes, required repeated uses, weather conditions and overlay removal are not simulated.
