"use client";

import type { DesignSpec } from "agent-typography-inspector/design-md";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import { createContext, useContext, useEffect, useState } from "react";

type SetDesign = Dispatch<SetStateAction<DesignSpec | undefined>>;

const TypographyDesignContext = createContext<DesignSpec | undefined>(
  undefined
);

const SetTypographyDesignContext = createContext<SetDesign | null>(null);

export const TypographyDesignProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [design, setDesign] = useState<DesignSpec>();

  return (
    <SetTypographyDesignContext value={setDesign}>
      <TypographyDesignContext value={design}>
        {children}
      </TypographyDesignContext>
    </SetTypographyDesignContext>
  );
};

export const useTypographyDesign = () => useContext(TypographyDesignContext);

export const TypographyDesignSource = ({ design }: { design: DesignSpec }) => {
  const setDesign = useContext(SetTypographyDesignContext);

  if (!setDesign) {
    throw new Error("TypographyDesignSource requires TypographyDesignProvider");
  }

  useEffect(() => {
    setDesign(design);

    return () => {
      setDesign((current) => (current === design ? undefined : current));
    };
  }, [design, setDesign]);

  return null;
};
