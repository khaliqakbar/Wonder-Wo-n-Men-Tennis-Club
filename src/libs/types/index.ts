export type TUser = {
  id: string;
  username: string;
  email: string;
  password: string;
  role: string;
  createdAt: string;
  updatedAt: string;
};

export type TTokenCheckResponse = {
  dataToken: {
    ID_User: string;
    role: string;
  };
  message?: string;
};

export type TGallery = {
  id: string;
  imageUrl: string;
  createdAt: string;
  uploadedBy: string;
  eventId: string;
};

export type TEvent = {
  id: string;
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  user: TUser;
  galleries: TGallery[];
};