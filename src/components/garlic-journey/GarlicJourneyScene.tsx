import type { CSSProperties } from "react";
import { scenes } from "./scenes";
import bulb from "@/assets/garlic-journey/bulb.webp";
import clove from "@/assets/garlic-journey/clove.webp";
import truck from "@/assets/garlic-journey/truck.webp";
import pouch from "@/assets/garlic-journey/pouch.webp";
import wheel from "@/assets/garlic-journey/wheel.webp";
import mallExterior from "@/assets/garlic-journey/mall-exterior.webp";
import mallExteriorMobile from "@/assets/garlic-journey/mall-exterior-mobile.webp";
import crate from "@/assets/garlic-journey/crate.webp";

function CargoVehicle({ className }: { className: string }) {
  return (
    <div className={className}>
      <img className="journey-vehicle-body" src={truck} alt="" />
      <img className="journey-wheel journey-wheel-front" src={wheel} alt="" />
      <img className="journey-wheel journey-wheel-rear" src={wheel} alt="" />
    </div>
  );
}

export function GarlicJourneyScene({ index, active }: { index: number; active: boolean }) {
  const scene = scenes[index];
  if (!scene) return null;

  return (
    <div
      className="garlic-journey-scene"
      data-scene={index}
      data-active={active}
      aria-hidden="true"
    >
      <picture>
        {"mobile" in scene && <source media="(max-width: 767px)" srcSet={scene.mobile} />}
        <img
          className="garlic-journey-photo"
          src={scene.image}
          alt=""
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding={index === 0 ? "auto" : "async"}
        />
      </picture>
      {index === 0 && <img className="journey-prop journey-crate" src={crate} alt="" />}
      {index === 1 && (
        <>
          <CargoVehicle className="journey-prop journey-truck" />
          <img className="journey-prop journey-unload" src={crate} alt="" />
        </>
      )}
      {index === 2 && (
        <div className="journey-belt">
          {[0, 1, 2].map((step) => (
            <img
              key={step}
              className="journey-prop journey-cleaning-bulb"
              style={{ "--offset": step } as CSSProperties}
              src={bulb}
              alt=""
            />
          ))}
        </div>
      )}
      {index === 3 && (
        <div className="journey-split">
          <img className="journey-prop journey-whole" src={bulb} alt="" />
          {[-140, -72, -18, 38, 90, 142].map((x, step) => (
            <img
              key={x}
              className="journey-prop journey-clove"
              style={
                {
                  "--spread": `${x}px`,
                  "--drop": `${52 + (step % 3) * 22}px`,
                  "--turn": `${(step - 3) * 19}deg`,
                } as CSSProperties
              }
              src={clove}
              alt=""
            />
          ))}
        </div>
      )}
      {index === 4 && (
        <div className="journey-packing">
          <img className="journey-prop journey-pack-clove" src={clove} alt="" />
          <img className="journey-prop journey-pouch" src={pouch} alt="" />
        </div>
      )}
      {index === 5 && (
        <div className="journey-mall-arrival">
          <picture>
            <source media="(max-width: 767px)" srcSet={mallExteriorMobile} />
            <img className="garlic-journey-photo" src={mallExterior} alt="" decoding="async" />
          </picture>
          <CargoVehicle className="journey-prop journey-delivery" />
        </div>
      )}
    </div>
  );
}
