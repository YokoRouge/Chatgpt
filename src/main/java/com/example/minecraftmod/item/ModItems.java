package com.example.minecraftmod.item;

import com.example.minecraftmod.ExampleMod;
import net.fabricmc.fabric.api.itemgroup.v1.ItemGroupEvents;
import net.minecraft.item.Item;
import net.minecraft.item.ItemGroups;
import net.minecraft.registry.Registries;
import net.minecraft.registry.Registry;
import net.minecraft.util.Identifier;

public final class ModItems {
    public static final Item VASH_REVOLVER = registerItem("vash_revolver", new Item(new Item.Settings().maxCount(1)));
    public static final Item PLANT_CORE = registerItem("plant_core", new Item(new Item.Settings()));
    public static final Item ANGEL_ARM_RELIC = registerItem("angel_arm_relic", new Item(new Item.Settings().maxCount(1).fireproof()));

    private ModItems() {
    }

    private static Item registerItem(String name, Item item) {
        return Registry.register(Registries.ITEM, Identifier.of(ExampleMod.MOD_ID, name), item);
    }

    public static void registerModItems() {
        ExampleMod.LOGGER.info("Registering TRIGUN STAMPEDE items for {}", ExampleMod.MOD_ID);

        ItemGroupEvents.modifyEntriesEvent(ItemGroups.COMBAT).register(entries -> entries.add(VASH_REVOLVER));
        ItemGroupEvents.modifyEntriesEvent(ItemGroups.INGREDIENTS).register(entries -> entries.add(PLANT_CORE));
        ItemGroupEvents.modifyEntriesEvent(ItemGroups.TOOLS).register(entries -> entries.add(ANGEL_ARM_RELIC));
    }
}
