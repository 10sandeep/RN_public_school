import { Icon, type IconName } from "./Icon";

const colours = ["bg-sun", "bg-coral", "bg-mint", "bg-azure"];

/** Coloured square with an icon. `index` picks the colour. */
export function IconTile({ icon, index }: { icon: IconName; index: number }) {
  return (
    <span
      className={`grid size-12 place-items-center rounded-lg text-ink ${colours[index % colours.length]}`}
    >
      <Icon name={icon} />
    </span>
  );
}
