let tempScore = qna.reduce(
          (acc, curr) => (curr.answer == curr.selected ? acc + 1 : acc),
          0
        );
        setScore(tempScore);