use itertools::Itertools;
use js_sys::Uint8Array;
use serde_wasm_bindgen::{from_value, to_value};
use wasm_bindgen::prelude::*;

use crate::network::Network;
mod network;

#[wasm_bindgen]
extern "C" {
    pub fn alert(s: &str);
}

#[wasm_bindgen]
pub fn greet(name: &str) {
    alert(&format!("Hello, {}!", name));
}

#[wasm_bindgen]
pub fn generate_network(memmory_size: usize, memmories: Uint8Array) -> Result<JsValue, JsValue> {
    let memmories: Vec<Vec<i8>> = memmories
        .to_vec()
        .iter()
        .map(|i| if *i > 0 { 1 as i8 } else { -1 as i8 })
        .chunks(memmory_size)
        .into_iter()
        .map(|chunk| chunk.collect())
        .collect();

    let network = Network::from_memmories(&memmories)
        .map_err(|err| JsValue::from_str(format!("{:?}", err).as_str()))?;

    Ok(to_value(&network.weights).unwrap())
}

#[wasm_bindgen]
pub fn make_step_of_network(state: Uint8Array, network: JsValue) -> Result<Uint8Array, JsValue> {
    let weights: Vec<Vec<f32>> = from_value(network).unwrap();
    let state: Vec<i8> = state
        .to_vec()
        .iter()
        .map(|i| if *i > 0 { 1 as i8 } else { -1 as i8 })
        .collect();
    let network = Network::new(weights);
    let result: Vec<u8> = network
        .make_step(&state)
        .iter()
        .map(|i| if *i > 0 { 1 as u8 } else { 0 as u8 })
        .collect();

    Ok(Uint8Array::from(result.as_slice()))
}

#[wasm_bindgen]
pub fn is_network_stable(state: Uint8Array, network: JsValue) -> Result<js_sys::Array, String> {
    let weights: Vec<Vec<f32>> =
        from_value(network).map_err(|_| String::from("Failed to parse weights"))?;
    let state: Vec<i8> = state
        .to_vec()
        .iter()
        .map(|i| if *i > 0 { 1 as i8 } else { -1 as i8 })
        .collect();

    let network = Network::new(weights);
    let result = network.is_stable(&state);
    Ok(js_sys::Array::of2(
        &result.is_stable.into(),
        &result.data.into(),
    ))
}
