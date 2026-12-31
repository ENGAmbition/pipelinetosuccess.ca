"use client";

import { PROGRAMS } from "@/content/home";
import { pickProgram, usePickedProgram } from "./pickedProgram";
import { Word } from "./Word";

export function ProgramPicker() {
  const picked = usePickedProgram();
  const { text, label, href } = PROGRAMS[picked];

  return (
    <>
      <div className="picker" role="group" aria-label="Programs">
        {PROGRAMS.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === picked}
            onClick={() => pickProgram(index)}
          >
            <Word>{name}</Word>
          </button>
        ))}
      </div>
      <div className="detail" aria-live="polite">
        <p className="lead">{text}</p>
        <a className="button" href={href}>
          {label}
        </a>
      </div>
    </>
  );
}
