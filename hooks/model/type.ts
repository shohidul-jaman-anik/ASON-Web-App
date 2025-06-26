export type modelStatus = {
  status: modelStatusType;
  drawer: boolean;
  data: any;
};

export type modelStatusType = 
"close" | 
"notification" | 
"create-model" |
"invite-friends";
