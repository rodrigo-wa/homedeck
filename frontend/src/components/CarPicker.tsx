import type { CarKey } from "../plan3d-cars-i18n";
import { carText } from "../plan3d-cars-i18n";
import { CARS, CAR_COLORS, carOf, type CarModel } from "../plan3d/car-list";
import { HDSelect } from "./HDSelect";

// Brand, model and color of a car: the same choice in the vehicle card and in the garage of the 3D plan.

const OTHER = "other";
/** A model's name with its brand; the ones without a brand are kinds of car, said in the person's language. */
export function carName(model: CarModel, language?: string) {
  return model.brand ? `${model.brand} ${model.name}` : carText(language)(model.name as CarKey);
}

/** The brand and, once there is one, the model. `guess`: what Home Assistant says the car is. */
export function CarModelRows({ guess, language, onChange, row, value }: { guess?: CarModel; language?: string; onChange: (id: string | undefined) => void; row: string; value?: string }) {
  const c = carText(language);
  const model = carOf(value);
  const models = CARS.find((item) => item.brand === model?.brand)?.models ?? [];
  return <>
    <div className={row}><span>{c("brand")}</span><HDSelect ariaLabel={c("brand")} onChange={(brand) => {
      if (brand === "auto") onChange(guess?.id);
      else onChange(brand ? CARS.find((item) => (item.brand || OTHER) === brand)?.models[0].id : undefined);
    }} options={[
      { value: "", label: c("plain") },
      ...(guess && guess.id !== value ? [{ value: "auto", label: `${c("auto")} · ${carName(guess)}` }] : []),
      ...CARS.map(({ brand }) => ({ value: brand || OTHER, label: brand || c("other") })),
    ]} value={model ? model.brand || OTHER : ""} /></div>
    {model && <div className={row}><span>{c("model")}</span><HDSelect ariaLabel={c("model")} onChange={onChange} options={models.map((item) => ({ value: item.id, label: item.brand ? item.name : carName(item, language) }))} value={model.id} /></div>}
  </>;
}

export function CarColors({ className, language, onChange, value }: { className: string; language?: string; onChange: (color: string) => void; value: string }) {
  const c = carText(language);
  const own = !CAR_COLORS.includes(value);
  return <div aria-label={c("color")} className={className} role="radiogroup">
    {CAR_COLORS.map((color) => <button aria-checked={color === value} aria-label={color} key={color} onClick={() => onChange(color)} role="radio" style={{ background: color }} type="button" />)}
    <label className="hd-car-color" data-on={own || undefined} style={own ? { background: value } : undefined} title={c("otherColor")}><input aria-label={c("otherColor")} onChange={(event) => onChange(event.target.value)} type="color" value={value} /></label>
  </div>;
}
