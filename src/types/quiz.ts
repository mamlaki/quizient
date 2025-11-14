// Quiz/question related types
export type Question = {
  '@_type': 'multichoice' | 'truefalse' | 'shortanswer';
  name: { text: string };
  questiontext: {
      '@_format': 'html';
      text: {
          '#cdata': string;
      };
  };
  answer: any[];
  usecase?: number;
  generalfeedback?: {
    '@_format': 'html';
    text: {
      '#cdata': string;
    };
  };
  idnumber?: string;
  tags?: {
    tag: Array<{ text: string }>;
  };
}

export type Row = {
  Type: string;
  Title: string;
  Question: string;
  OptionA?: string;
  OptionB?: string;
  OptionC?: string;
  OptionD?: string;
  Correct?: string;
  UseCase?: string;
  ID?: string;
  Feedback?: string;
  Tag1?: string;
  Tag2?: string;
  Tag3?: string;
};
