import * as React from "react"

/** Chunky letters that tip and bounce off the line, one by one. */
function Lettering({ children }: { children: React.ReactNode }) {
  return React.Children.map(children, (child) => {
    if (typeof child !== "string") {
      return child
    }
    return child.split(" ").map((word, place) => (
      <React.Fragment key={place}>
        {place > 0 && " "}
        <span className="wp-bounce">
          {[...word].map((letter, spot) => (
            <span key={spot}>{letter}</span>
          ))}
        </span>
      </React.Fragment>
    ))
  })
}

export { Lettering }
