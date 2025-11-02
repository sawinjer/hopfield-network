use js_sys::Uint8Array;

pub struct Network {
    pub weights: Vec<Vec<f32>>,
}

#[derive(Debug, PartialEq, Eq)]
pub enum NetworkCreationError {
    NoMemmoriesProvider,
    MemmoriesHaveNotConsisntentSize,
}

pub struct NetworkState {
    pub is_stable: bool,
    pub data: Uint8Array,
}

impl Network {
    pub fn new(weights: Vec<Vec<f32>>) -> Self {
        Network { weights }
    }

    pub fn from_memmories(memmories: &Vec<Vec<i8>>) -> Result<Self, NetworkCreationError> {
        let size = memmories.get(0).map(|memmroy| memmroy.len());

        let size = match size {
            None => Err(NetworkCreationError::NoMemmoriesProvider),
            Some(size) => {
                let is_not_consistent = memmories.iter().any(|memmory| memmory.len() != size);

                if is_not_consistent {
                    Err(NetworkCreationError::MemmoriesHaveNotConsisntentSize)
                } else {
                    Ok(size)
                }
            }
        }?;

        let mut weights = Vec::with_capacity(size);

        for _ in 0..size {
            let mut row = Vec::with_capacity(size);
            for _ in 0..size {
                row.push(0.0);
            }

            weights.push(row);
        }

        for memmory in memmories {
            for i in 0..memmory.len() {
                for j in 0..memmory.len() {
                    if i == j {
                        weights[i][j] = 0.0;
                        continue;
                    }

                    weights[i][j] +=
                        (memmory[i] as f32 * memmory[j] as f32) / memmories.len() as f32;
                }
            }
        }

        Ok(Self { weights })
    }

    pub fn make_step(&self, state: &Vec<i8>) -> Vec<i8> {
        let mut new_state: Vec<i8> = vec![];

        for i in 0..state.len() {
            let mut value: f32 = 0.0;

            for j in 0..state.len() {
                value += state[j] as f32 * (self.weights[i][j] / state.len() as f32);
            }

            if value > 0.0 {
                new_state.push(1);
            } else {
                new_state.push(-1);
            }
        }

        new_state
    }

    pub fn is_stable(&self, state: &Vec<i8>) -> NetworkState {
        let next_state = self.make_step(state);

        NetworkState {
            is_stable: state == &next_state,
            data: Uint8Array::from(
                next_state
                    .iter()
                    .map(|i| if *i > 0 { 1 as u8 } else { 0 as u8 })
                    .collect::<Vec<u8>>()
                    .as_slice(),
            ),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_returns_error_if_no_memmroies_provider() {
        let result = Network::from_memmories(&vec![]).err();
        assert_eq!(Some(NetworkCreationError::NoMemmoriesProvider), result);
    }

    #[test]
    fn it_returns_error_if_invalid_memmroies_provider() {
        let result = Network::from_memmories(&vec![vec![1], vec![1, -1]]).err();

        assert_eq!(
            Some(NetworkCreationError::MemmoriesHaveNotConsisntentSize),
            result
        );
    }

    #[test]
    fn it_calculates_correct_weights_for_1_memmory() {
        /*
         *
         *    1 2 3 4
         *  1 0 - - +
         *  2 - 0 + -
         *  3 - + 0 -
         *  4 + - - 0
         *
         * */

        let memmories = vec![vec![1, -1, -1, 1]];
        let result = Network::from_memmories(&memmories);

        assert_eq!(
            result.unwrap().weights,
            vec![
                vec![0.0, -1.0, -1.0, 1.0],
                vec![-1.0, 0.0, 1.0, -1.0],
                vec![-1.0, 1.0, 0.0, -1.0],
                vec![1.0, -1.0, -1.0, 0.0]
            ]
        );
    }

    #[test]
    fn it_calculates_correct_weights_for_2_memmory() {
        /*
         *
         *    1 2 3 4
         *  1 0 - - +
         *  2 - 0 + -
         *  3 - + 0 -
         *  4 + - - 0
         *
         *    1 2 3 4
         *  1 0 - - -
         *  2 - 0 + +
         *  3 - + 0 +
         *  4 - + + 0
         *
         * */

        let memmories = vec![vec![1, -1, -1, 1], vec![-1, 1, 1, 1]];
        let result = Network::from_memmories(&memmories);

        assert_eq!(
            result.unwrap().weights,
            vec![
                vec![0.0, -1.0, -1.0, 0.0],
                vec![-1.0, 0.0, 1.0, 0.0],
                vec![-1.0, 1.0, 0.0, 0.0],
                vec![0.0, 0.0, 0.0, 0.0]
            ]
        );
    }

    #[test]
    fn it_calculates_next_step_of_system() {
        let target = vec![1, -1, -1, 1];
        let network = Network::new(vec![
            vec![0.0, -1.0, -1.0, 1.0],
            vec![-1.0, 0.0, 1.0, -1.0],
            vec![-1.0, 1.0, 0.0, -1.0],
            vec![1.0, -1.0, -1.0, 0.0],
        ]);

        let next_state = network.make_step(&vec![1, -1, -1, -1]);

        assert_eq!(next_state, target);
    }

    #[test]
    fn it_determines_stability() {
        let target = vec![1, -1, -1, 1];
        let network = Network::new(vec![
            vec![0.0, -1.0, -1.0, 1.0],
            vec![-1.0, 0.0, 1.0, -1.0],
            vec![-1.0, 1.0, 0.0, -1.0],
            vec![1.0, -1.0, -1.0, 0.0],
        ]);

        assert!(network.is_stable(&target).is_stable)
    }
}
