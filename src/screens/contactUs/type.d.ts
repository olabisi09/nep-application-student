interface Title{
    id: number,
    titleName: string,
    activeStatus: boolean,
    isDeleted: boolean
  }
  interface TitleResponse extends Response {
    data: Title[];
  }
  