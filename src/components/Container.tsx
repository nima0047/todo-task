import React from "react";

interface ContainerProp {
  children: React.ReactNode;
  icon: React.ElementType;
  iconSize: number;
  iconColor: string;
  iconBackgroundColor: string;
  title: string;
}

const Container: React.FC<ContainerProp> = ({
  children,
  icon: Icon,
  iconSize,
  iconColor = "white",
  iconBackgroundColor,
  title,
}) => {
  return (
    <div className="p-4 bg-white shadow-xl rounded-md w-[800px]">
      <div className="flex flex-row gap-4 h-4">
        <div
          style={{ backgroundColor: iconBackgroundColor }}
          className="rounded-sm h-16 w-16 flex items-center justify-center -translate-y-2/3"
        >
          <Icon size={iconSize} color={iconColor} />
        </div>

        <p className="text-gray-400 font-bold">{title.toUpperCase()}</p>
      </div>

      <hr className="border-t border-gray-300 my-4" />

      <div>{children}</div>
    </div>
  );
};

export default Container;
