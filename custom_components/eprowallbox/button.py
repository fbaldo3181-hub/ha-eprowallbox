"""Button platform for eProWallbox."""

from __future__ import annotations

from dataclasses import dataclass

from homeassistant.components.button import ButtonEntity, ButtonEntityDescription
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from . import EprowallboxConfigEntry
from .const import DOMAIN
from .coordinator import REGISTERS, TemplateCoordinator

PARALLEL_UPDATES = 1

# Valeur à écrire pour activer les commandes d'écriture seule (cf. doc Modbus)
ACTIVATE_VALUE = 0x5555


@dataclass(frozen=True, kw_only=True)
class EprowallboxButtonDescription(ButtonEntityDescription):
    """Button writing a command value to a write-only Modbus register."""

    address: int
    value: int = ACTIVATE_VALUE
    # Préfixes des clés du coordinator à relire après la commande
    refresh_prefixes: tuple[str, ...] = ()


BUTTON_DESCRIPTIONS: tuple[EprowallboxButtonDescription, ...] = (
    EprowallboxButtonDescription(
        key="reset_energy",  # RESET_ENERGY (40501) : remet à zéro les compteurs
        name="Reset Energy",
        address=40501,
        refresh_prefixes=("active_energy", "reactive_energy"),
        entity_category=EntityCategory.CONFIG,
        # Action irréversible : désactivé par défaut, à activer manuellement
        entity_registry_enabled_default=False,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: EprowallboxConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up button entities."""
    coordinator = entry.runtime_data.coordinator
    async_add_entities(
        EprowallboxButton(coordinator, entry, description)
        for description in BUTTON_DESCRIPTIONS
    )


class EprowallboxButton(CoordinatorEntity[TemplateCoordinator], ButtonEntity):
    """Button sending a command to the wallbox."""

    entity_description: EprowallboxButtonDescription
    _attr_has_entity_name = True

    def __init__(
        self,
        coordinator: TemplateCoordinator,
        entry: EprowallboxConfigEntry,
        description: EprowallboxButtonDescription,
    ) -> None:
        """Initialize the button."""
        super().__init__(coordinator)
        self.entity_description = description
        self._attr_unique_id = f"{entry.entry_id}_{description.key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title,
            manufacturer="eProWallbox",
        )

    async def async_press(self) -> None:
        """Send the command, then re-read the affected registers."""
        description = self.entity_description
        await self.coordinator.async_write_register(
            description.address, description.value
        )
        for register in REGISTERS:
            if register.key.startswith(description.refresh_prefixes):
                self.coordinator.force_refresh_key(register.key)
        await self.coordinator.async_request_refresh()
