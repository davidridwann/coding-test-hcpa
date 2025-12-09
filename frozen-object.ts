type DeepReadonly<T> = T extends (infer U)[]
  ? readonly DeepReadonly<U>[]
  : T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;

type FrozenObject<T> = T & DeepReadonly<T>;

interface User {
  name: string;
  age: number;
  address: {
    street: string;
    city: string;
    coordinates: {
      lat: number;
      lon: number;
    };
  };
  tags: string[];
}

const frozenUser: FrozenObject<User> = {
  name: "Alice",
  age: 30,
  address: {
    street: "123 Main St",
    city: "Wonderland",
    coordinates: {
      lat: 40.7128,
      lon: -74.0060
    }
  },
  tags: ["developer", "typescript"]
};


function updateUserName(user: User, newName: string): void {
  user.name = newName; 
}

function updateUserAge(user: User, newAge: number): void {
  user.age = newAge; 
}

function updateUserAddress(user: User, newStreet: string): void {
  user.address.street = newStreet; 
}

function updateCoordinates(user: User, lat: number, lon: number): void {
  user.address.coordinates.lat = lat;
  user.address.coordinates.lon = lon;
}

function addTag(user: User, tag: string): void {
  user.tags.push(tag);
}


updateUserName(frozenUser, "Bob");
updateUserAge(frozenUser, 31);
updateUserAddress(frozenUser, "456 Oak Ave");
updateCoordinates(frozenUser, 50.0, -80.0);
addTag(frozenUser, "admin");

const mutableUser: User = frozenUser;
mutableUser.name = "Charlie";

interface Point {
  x: number;
  y: number;
}

const frozenPoint: FrozenObject<Point> = { x: 10, y: 20 };
frozenPoint.x = 30;

function movePoint(point: Point, dx: number, dy: number): void {
  point.x += dx;
  point.y += dy;
}

movePoint(frozenPoint, 5, 5);

interface Config {
  items: Array<{ id: number; value: string }>;
}

const frozenConfig: FrozenObject<Config> = {
  items: [
    { id: 1, value: "first" },
    { id: 2, value: "second" }
  ]
};

function updateConfigItem(config: Config, index: number, newValue: string): void {
  config.items[index].value = newValue;
}

updateConfigItem(frozenConfig, 0, "updated");

export type { FrozenObject };

