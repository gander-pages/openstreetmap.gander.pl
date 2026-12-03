// Groups StreetComplete and SCEE quest types and overlays (changeset tag "StreetComplete:quest_type").
// The grouping is this site's own choice.

const names = (list: string): string[] => list.trim().split(/\s+/);

const QUESTS = {
  places: names(`
    PlacesOverlay ShopsOverlay AddPlaceName AddOpeningHours CheckOpeningHoursSigned CheckShopExistence CheckShopType
    AddAcceptsCards AddHairdresserCustomers AddAtmCashIn AddAtmOperator AddWheelchairAccessBusiness AddVegetarian
    AddVegan AddAirConditioning AddSelfServiceLaundry AddCarWashType AddGeneralFee AddParcelLockerPickup
    AddParcelLockerMailIn AddBikeRentalType AddChargingStationCapacity AddWheelchairAccessOutside`),
  roads: names(`
    AddRoadSurface SurfaceOverlay AddRoadSmoothness AddTracktype AddLanes AddLaneMarkings AddRoadWidth AddRoadName
    AddMaxSpeed AddMaxHeight AddMaxPhysicalHeight AddMaxWeight AddOneway AddWayLit WayLitOverlay
    MarkCompletedHighwayConstruction RestrictionOverlay AddBarrierOnRoad AddBollardType AddRailwayCrossingBarrier
    AddBridgeStructure`),
  walkingCycling: names(`
    AddPathSurface AddPathSmoothness AddSidewalk SidewalkOverlay AddSidewalkSurface AddFootwayPartSurface
    AddCycleway CyclewayOverlay AddCyclewayPartSurface AddCyclewayWidth AddCyclewaySegregation AddCrossing
    AddCrossingType AddCrossingIsland AddCrossingMarkings AddCrossingSignals AddCrossingKerbHeight
    AddTrafficSignalsSound AddTrafficSignalsButton AddTrafficSignalsVibration AddTactilePavingCrosswalk
    AddTactilePavingKerb AddTactilePavingSteps AddKerbHeight AddStepsIncline AddStepsRamp AddStepCount AddHandrail
    AddBarrierOnPath AddBarrierType AddBarrierOpening AddProhibitedForPedestrians`),
  parking: names(`
    StreetParkingOverlay AddParkingType AddParkingFee AddParkingAccess AddBikeParkingCover AddBikeParkingCapacity
    AddBikeParkingType AddBikeParkingFee AddBikeParkingAccess AddMotorcycleParkingCapacity AddMotorcycleParkingCover`),
  publicTransport: names(`
    AddBusStopLit AddBusStopName AddBusStopShelter AddBinStatusOnBusStop AddBenchStatusOnBusStop
    AddTactilePavingBusStop AddAerialwayBicycleAccess`),
  buildingsAddresses: names(`
    BuildingsOverlay AddBuildingType AddBuildingLevels AddRoofShape AddBuildingColour AddIsBuildingUnderground
    MarkCompletedBuildingConstruction AddEntrance AddEntranceReference AddLevel AddHousenumber AddAddressStreet
    AddressOverlay`),
  amenities: names(`
    ThingsOverlay CheckExistence AddBenchBackrest AddSeating AddBoardType AddBoardName AddMemorialType
    AddPlaygroundAccess AddPitchSurface AddPitchLit AddSport AddBeachSurface AddForestLeafType
    AddFireHydrantPosition AddFireHydrantType AddFireHydrantDiameter AddDefibrillatorLocation AddIsAmenityIndoor
    AddAmenityCover AddToiletsFee AddToiletAvailability AddWheelchairAccessToilets AddWheelchairAccessToiletsPart
    AddBabyChangingTable AddDrinkingWaterType AddCampShower AddCampDrinkingWater AddClothingBinOperator
    AddRecyclingContainerMaterials AddPostboxCollectionTimes AddBicyclePump AddBicycleRepairStationServices
    AddAirCompressor AddGritBinSeasonal AddPowerAttachment AddPowerPolesMaterial`),
  // Free-form edits of SCEE: the subject is not recorded.
  freeForm: names(`TagEdit AddNode`),
};

export type Category = keyof typeof QUESTS | 'other';

const BY_QUEST = new Map(
  Object.entries(QUESTS).flatMap(([category, list]) => list.map((quest) => [quest, category as Category] as const)),
);

/** "other" is a quest type missing from the table above. */
export const category = (quest: string): Category => BY_QUEST.get(quest) ?? 'other';
